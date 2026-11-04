import {input,reply} from '../../_lib/hni-quotes.js';
import {notifySession} from '../../_lib/session-notifications.js';

// Input is Dubai local time; existing bookings store IST, including date rollover.
export function rescheduleTime(date,time,at=Date.now()) {
 if(!/^\d{4}-\d{2}-\d{2}$/.test(date||'')||!/^([01]\d|2[0-3]):[0-5]\d$/.test(time||''))throw Error('Choose a valid date and time in Dubai time.');
 const stamp=Date.parse(date+'T'+time+':00+04:00');
 if(!Number.isFinite(stamp)||new Date(stamp+240*60000).toISOString().slice(0,16)!==date+'T'+time)throw Error('Choose a valid date and time.');
 if(stamp<=at||stamp>at+365*86400000)throw Error('Choose a future appointment within the next 365 days.');
 const stored=new Date(stamp+330*60000).toISOString();
 return {date:stored.slice(0,10),time:stored.slice(11,16)};
}
export async function onRequestPost({request,env}) {
 const db=env.BOOKINGS_DB;if(!db)return reply({ok:false,error:'Bookings database unavailable.'},503);
 let d,target;
 try {d=await input(request);if(!/^[a-f0-9-]{36}$/.test(d.id||'')||d.confirmReschedule!==true)throw Error('Confirm the new appointment before submitting.');target=rescheduleTime(d.date,d.time);}catch(e){return reply({ok:false,error:e.message},400);}
 try {
  // Checking this table before mutation makes a missing migration harmless.
  const previous=await db.prepare('SELECT * FROM nfx_session_reschedules WHERE session_id=?').bind(d.id).first();
  const q=await db.prepare('SELECT c.status,c.notify_lock_until,b.date,b.time,b.booking_status FROM nfx_session_checkouts c JOIN bookings b ON b.id=c.id WHERE c.id=?').bind(d.id).first();
  if(!q||q.status!=='PAID'||q.booking_status!=='confirmed')return reply({ok:false,error:'Only confirmed, paid sessions can be rescheduled.'},409);
  if(previous&&!previous.completed_at)return reply({ok:false,error:'The last reschedule is still processing. Use Send / retry notifications before changing the time again.'},409);
  if(q.date===target.date&&q.time===target.time)return reply({ok:false,error:'Choose a different appointment time.'},400);
  const revision=crypto.randomUUID(),now=Math.floor(Date.now()/1000),iso=new Date().toISOString();
  // One transaction reserves the slot, records the reschedule, and resets delivery.
  // The revision predicate prevents a concurrent request from changing a second time.
  const results=await db.batch([
   db.prepare(`INSERT INTO nfx_session_reschedules(session_id,revision,previous_date,previous_time,new_date,new_time,requested_at,calendar_updated,completed_at)
    SELECT c.id,?,b.date,b.time,?,?,?,0,NULL FROM nfx_session_checkouts c JOIN bookings b ON b.id=c.id
    WHERE c.id=? AND c.status='PAID' AND b.booking_status='confirmed' AND c.notify_lock_until<?
    AND b.date=? AND b.time=?
    AND NOT EXISTS(SELECT 1 FROM nfx_session_reschedules s WHERE s.session_id=c.id AND s.completed_at IS NULL)
    AND NOT EXISTS(SELECT 1 FROM blocked_dates WHERE date=?)
    AND NOT EXISTS(SELECT 1 FROM blocked_slots WHERE ABS(julianday(date||'T'||time)-julianday(?||'T'||?))*1440<74.99999)
    AND NOT EXISTS(SELECT 1 FROM bookings other WHERE other.id<>c.id
     AND (other.booking_status='confirmed' OR (other.booking_status='held' AND (other.hold_expires_at IS NULL OR other.hold_expires_at>?)))
     AND ABS(julianday(other.date||'T'||other.time)-julianday(?||'T'||?))*1440<74.99999)
    ON CONFLICT(session_id) DO UPDATE SET revision=excluded.revision,previous_date=excluded.previous_date,previous_time=excluded.previous_time,new_date=excluded.new_date,new_time=excluded.new_time,requested_at=excluded.requested_at,calendar_updated=0,completed_at=NULL`)
    .bind(revision,target.date,target.time,now,d.id,now,q.date,q.time,target.date,target.date,target.time,iso,target.date,target.time),
   db.prepare(`UPDATE bookings SET date=?,time=? WHERE id=? AND EXISTS(SELECT 1 FROM nfx_session_reschedules WHERE session_id=? AND revision=?)`).bind(target.date,target.time,d.id,d.id,revision),
   db.prepare(`UPDATE nfx_session_checkouts SET student_email_sent=NULL,admin_email_sent=NULL,notify_error='Reschedule notification pending.' WHERE id=? AND EXISTS(SELECT 1 FROM nfx_session_reschedules WHERE session_id=? AND revision=?)`).bind(d.id,d.id,revision)
  ]);
  if(results[0]?.meta?.changes!==1)return reply({ok:false,error:'That time is blocked, overlaps another reservation, or this session is already processing. Refresh and choose another time.'},409);
  const notifications=await notifySession(env,d.id);
  return reply({ok:true,message:'Appointment rescheduled. '+(notifications.pending?'Calendar or email delivery needs a retry.':'New appointment details accepted by the email provider.'),notifications});
 }catch(e){return reply({ok:false,error:String(e.message).includes('no such table')?'Run the session reschedule migration in BOOKINGS_DB first.':'Reschedule could not finish. Refresh the booking and retry notifications if the new time is shown.'},503);}
}
