const EMAIL=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const MEET=/^https:\/\/meet\.google\.com\/[a-z]{3}-[a-z]{4}-[a-z]{3}$/;
const safeText=v=>String(v||'').replace(/[\r\n\t]+/g,' ').trim();
async function jsonFetch(url,options,error){const r=await fetch(url,{...options,signal:AbortSignal.timeout(15000)});if(!r.ok)throw Error(error);return r.json()}
export async function createMeet(env,q){
 if(!env.GOOGLE_CALENDAR_CLIENT_ID||!env.GOOGLE_CALENDAR_CLIENT_SECRET||!env.GOOGLE_CALENDAR_REFRESH_TOKEN)throw Error('Google Calendar is not connected. Connect it or add a unique Google Meet link in admin.');
 const token=await jsonFetch('https://oauth2.googleapis.com/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({client_id:env.GOOGLE_CALENDAR_CLIENT_ID,client_secret:env.GOOGLE_CALENDAR_CLIENT_SECRET,refresh_token:env.GOOGLE_CALENDAR_REFRESH_TOKEN,grant_type:'refresh_token'})},'Google Calendar authentication failed.');
 const eventId='b'+q.id.replaceAll('-',''), base='https://www.googleapis.com/calendar/v3/calendars/'+encodeURIComponent(env.GOOGLE_CALENDAR_ID||'primary')+'/events';
 const start=new Date(q.date+'T'+q.time+':00+05:30'),end=new Date(start.getTime()+45*60000);
 const headers={Authorization:'Bearer '+token.access_token,'Content-Type':'application/json'};
 const r=await fetch(base+'?conferenceDataVersion=1&sendUpdates=none',{method:'POST',headers,signal:AbortSignal.timeout(15000),body:JSON.stringify({id:eventId,summary:'GOAT | NFX — 1 on 1 Session',description:'Private session. Reference: '+q.id,start:{dateTime:start.toISOString(),timeZone:'Asia/Dubai'},end:{dateTime:end.toISOString(),timeZone:'Asia/Dubai'},visibility:'private',conferenceData:{createRequest:{requestId:q.id,conferenceSolutionKey:{type:'hangoutsMeet'}}}})});
 if(!r.ok&&r.status!==409)throw Error('Google Meet could not be created. Check Calendar permissions and Meet support.');
 let event=r.status===409?await jsonFetch(base+'/'+eventId,{headers},'Calendar event lookup failed.'):await r.json();
 let link=event.hangoutLink||event.conferenceData?.entryPoints?.find(p=>p.entryPointType==='video')?.uri;
 if(!MEET.test(link||'')){event=await jsonFetch(base+'/'+eventId,{headers},'Google Meet is still being prepared. Retry notifications.');link=event.hangoutLink||event.conferenceData?.entryPoints?.find(p=>p.entryPointType==='video')?.uri}
 if(!MEET.test(link||''))throw Error('Google Meet is still being prepared. Retry notifications.');
 return {link,eventId};
}
async function updateRescheduledMeet(env,q) {
 if(!env.GOOGLE_CALENDAR_CLIENT_ID||!env.GOOGLE_CALENDAR_CLIENT_SECRET||!env.GOOGLE_CALENDAR_REFRESH_TOKEN)throw Error('Connect Google Calendar before rescheduling this meeting.');
 // Reuse the stored event; create a deterministic event only for a manual link.
 const meeting=q.calendar_event_id?{eventId:q.calendar_event_id,link:q.meet_url}:await createMeet(env,q);
 const token=await jsonFetch('https://oauth2.googleapis.com/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({client_id:env.GOOGLE_CALENDAR_CLIENT_ID,client_secret:env.GOOGLE_CALENDAR_CLIENT_SECRET,refresh_token:env.GOOGLE_CALENDAR_REFRESH_TOKEN,grant_type:'refresh_token'})},'Google Calendar authentication failed.');
 const start=new Date(q.date+'T'+q.time+':00+05:30'),end=new Date(start.getTime()+45*60000);
 const base='https://www.googleapis.com/calendar/v3/calendars/'+encodeURIComponent(env.GOOGLE_CALENDAR_ID||'primary')+'/events/';
 const updated=await jsonFetch(base+encodeURIComponent(meeting.eventId)+'?sendUpdates=none',{method:'PATCH',headers:{Authorization:'Bearer '+token.access_token,'Content-Type':'application/json'},body:JSON.stringify({start:{dateTime:start.toISOString(),timeZone:'Asia/Dubai'},end:{dateTime:end.toISOString(),timeZone:'Asia/Dubai'}})},'Calendar update pending. Retry notifications.');
 const link=updated.hangoutLink||updated.conferenceData?.entryPoints?.find(p=>p.entryPointType==='video')?.uri||meeting.link;
 if(!MEET.test(link||''))throw Error('Google Meet link unavailable. Retry notifications.');
 return {eventId:meeting.eventId,link};
}
async function pendingReschedule(db,id) {
 try{return await db.prepare('SELECT * FROM nfx_session_reschedules WHERE session_id=? AND completed_at IS NULL').bind(id).first();}
 catch(e){if(String(e.message).includes('no such table'))return null;throw e;}
}
export async function notifySession(env,id){
 const db=env.BOOKINGS_DB, now=Math.floor(Date.now()/1000),errors=[];
 const lock=await db.prepare("UPDATE nfx_session_checkouts SET notify_lock_until=? WHERE id=? AND status='PAID' AND notify_lock_until<?").bind(now+180,id,now).run();
 if(lock.meta?.changes!==1)return {pending:true,message:'Notifications are already processing, or payment is not confirmed.'};
 try{
  const q=await db.prepare('SELECT c.*,b.date,b.time,b.student_name,b.student_email,b.student_phone FROM nfx_session_checkouts c JOIN bookings b ON b.id=c.id WHERE c.id=?').bind(id).first();
  const reschedule=await pendingReschedule(db,id);
  if(reschedule&&!reschedule.calendar_updated){const m=await updateRescheduledMeet(env,q);await db.batch([db.prepare('UPDATE nfx_session_checkouts SET meet_url=?,calendar_event_id=? WHERE id=?').bind(m.link,q.calendar_event_id||m.eventId,id),db.prepare('UPDATE nfx_session_reschedules SET calendar_updated=1 WHERE session_id=? AND revision=?').bind(id,reschedule.revision)]);q.meet_url=m.link;}
  if(!q.meet_url){try{const m=await createMeet(env,q);await db.prepare('UPDATE nfx_session_checkouts SET meet_url=?,calendar_event_id=? WHERE id=?').bind(m.link,m.eventId,id).run();q.meet_url=m.link}catch(e){throw Error(e.message)}}
  if(!MEET.test(q.meet_url))throw Error('A valid unique Google Meet link is required.');
  const start=new Date(q.date+'T'+q.time+':00+05:30');
  const when=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Dubai',dateStyle:'medium',timeStyle:'short'}).format(start)+' Dubai (UTC+4)';
  const amount=q.method==='crypto'?q.quoted_usdt+' USDT (BEP20)':'INR '+q.amount_inr;
  const details='Session: 1 on 1 with GOAT | NFX\nDate and time: '+when+'\nDuration: 45 minutes\nPayment: '+amount+' — confirmed\nGoogle Meet: '+q.meet_url+'\nReference: '+q.id;
  const sendEmail=async(to,subject,text,key)=>{
   if(!env.RESEND_API_KEY||!EMAIL.test(to||''))throw Error('Email delivery is not configured.');
   await jsonFetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+env.RESEND_API_KEY,'Content-Type':'application/json','Idempotency-Key':'session/'+id+'/'+(reschedule?'reschedule/'+reschedule.revision+'/':'')+key},body:JSON.stringify({from:env.BOOKING_EMAIL_FROM||'GOAT | NFX <applications@mail.nitishfx.com>',to:[to],subject,text})},'Email provider did not accept the notification.');
  };
  if(!q.student_email_sent){try{await sendEmail(q.student_email,reschedule?'Your GOAT | NFX session has been rescheduled':'Your GOAT | NFX session is confirmed','Hi '+safeText(q.student_name)+',\n\n'+(reschedule?'Your appointment has been rescheduled. This replaces the previous date and time. No further payment is required.\n\n':'')+details+'\n\nBring your charts and questions. Please keep your meeting link private.\nSupport: support@nitishfx.com','student');await db.prepare('UPDATE nfx_session_checkouts SET student_email_sent=? WHERE id=?').bind(now,id).run()}catch{errors.push('Customer email pending.')}}
  if(!q.admin_email_sent){try{await sendEmail(env.BOOKING_NOTIFY_EMAIL,reschedule?'Rescheduled 1 on 1 booking · GOAT | NFX':'Confirmed 1 on 1 booking · GOAT | NFX',details+'\n\nClient: '+safeText(q.student_name)+'\nEmail: '+safeText(q.student_email)+'\nPhone: '+safeText(q.student_phone),'admin');await db.prepare('UPDATE nfx_session_checkouts SET admin_email_sent=? WHERE id=?').bind(now,id).run()}catch{errors.push('Admin email pending: check BOOKING_NOTIFY_EMAIL and email setup.')}}
  if(reschedule&&!errors.length)await db.prepare('UPDATE nfx_session_reschedules SET completed_at=? WHERE session_id=? AND revision=?').bind(now,id,reschedule.revision).run();

 }catch(e){errors.push(e.message)}
 finally{await db.prepare('UPDATE nfx_session_checkouts SET notify_error=?,notify_lock_until=0 WHERE id=?').bind(errors.join(' ')||null,id).run()}
 return {pending:errors.length>0,message:errors.length?errors.join(' '):'Meeting created and notifications accepted by the email provider.'};
}
export async function notifySessionRequest(env,id){
 const db=env.BOOKINGS_DB;
 const q=await db.prepare("SELECT c.id,c.method,c.quoted_usdt,c.amount_inr,c.receipt,c.request_email_sent,b.student_name,b.student_email,b.student_phone,b.date,b.time FROM nfx_session_checkouts c JOIN bookings b ON b.id=c.id WHERE c.id=? AND c.status='PAYMENT_REVIEW'").bind(id).first();
 if(!q||q.request_email_sent)return {pending:false};
 if(!env.RESEND_API_KEY||!EMAIL.test(env.BOOKING_NOTIFY_EMAIL||''))return {pending:true};
 try{
  const when=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Dubai',dateStyle:'medium',timeStyle:'short'}).format(new Date(q.date+'T'+q.time+':00+05:30'))+' Dubai';
  const text='New session payment receipt — requires review. Appointment is not confirmed yet.\n\nClient: '+safeText(q.student_name)+'\nEmail: '+safeText(q.student_email)+'\nPhone: '+safeText(q.student_phone)+'\nRequested time: '+when+'\nPayment: '+(q.method==='crypto'?q.quoted_usdt+' USDT':'INR '+q.amount_inr)+'\nReceipt: '+q.receipt+'\nSession ID: '+q.id+'\n\nOpen your Command Centre > 1 on 1 Bookings to verify payment and confirm. A Google Meet link is created for the confirmed appointment.';
  await jsonFetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+env.RESEND_API_KEY,'Content-Type':'application/json','Idempotency-Key':'session/'+id+'/request'},body:JSON.stringify({from:env.BOOKING_EMAIL_FROM||'GOAT | NFX <applications@mail.nitishfx.com>',to:[env.BOOKING_NOTIFY_EMAIL],subject:'New session receipt needs review · GOAT | NFX',text})},'Request alert could not be sent.');
  await db.prepare('UPDATE nfx_session_checkouts SET request_email_sent=? WHERE id=?').bind(Math.floor(Date.now()/1000),id).run();return {pending:false};
 }catch{return {pending:true}}
}
