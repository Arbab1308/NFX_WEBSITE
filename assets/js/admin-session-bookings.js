const status=document.getElementById('status'),root=document.getElementById('records');let bookings=[];
const el=(t,v)=>{const n=document.createElement(t);if(v!==undefined)n.textContent=v;return n};
async function api(data){const r=await fetch('/api/admin/session-bookings',data?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}:{cache:'no-store'});if(r.status===401)throw Error('Sign in at /admin/ first.');const d=await r.json();if(!r.ok||!d.ok)throw Error(d.error||'Unable to load sessions.');return d}
const dubaiParts=q=>new Date(Date.parse(q.date+'T'+q.time+':00+05:30')+240*60000).toISOString().slice(0,16).split('T');
const readable=q=>{const [date,time]=dubaiParts(q),h=Number(time.slice(0,2));return date+' · '+(h%12||12)+time.slice(2)+' '+(h>=12?'PM':'AM')+' Dubai · 45 minutes'};
function rescheduleControl(q){
 const box=el('details');box.className='reschedule-control';box.append(el('summary','Reschedule session'));
 const form=el('form'),intro=el('p','Choose the new appointment in Dubai time (UTC+4). Submit to update Google Calendar and email the student and your notification inbox.');
 const dateLabel=el('label','New date — Dubai'),date=el('input');date.type='date';date.required=true;date.min=new Date(Date.now()+240*60000).toISOString().slice(0,10);dateLabel.append(date);
 const timeLabel=el('label','New time — Dubai'),time=el('input');time.type='time';time.required=true;timeLabel.append(time);
 const parts=dubaiParts(q);date.value=parts[0];time.value=parts[1];
 const confirmLabel=el('label'),confirm=el('input');confirm.type='checkbox';confirm.required=true;confirmLabel.className='review';confirmLabel.append(confirm,el('span','Send the student the new appointment date, time and meeting link.'));
 const feedback=el('p');feedback.setAttribute('role','status');
 const submit=el('button','Save & email reschedule');submit.type='submit';submit.className='glass';
 form.append(intro,dateLabel,timeLabel,confirmLabel,submit,feedback);
 form.addEventListener('submit',async e=>{e.preventDefault();if(!form.reportValidity())return;submit.disabled=true;feedback.textContent='Updating appointment and sending reschedule emails…';
  try{const response=await fetch('/api/admin/session-reschedule',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:q.id,date:date.value,time:time.value,confirmReschedule:confirm.checked})});const d=await response.json();if(!response.ok||!d.ok)throw Error(d.error||'Unable to reschedule.');status.textContent=d.message+' '+(d.notifications?.message||'');await load();}
  catch(error){feedback.textContent=error.message;submit.disabled=false;}
 });box.append(form);return box;
}
function action(label,data){const b=el('button',label);b.className='glass';b.addEventListener('click',async()=>{b.disabled=true;try{const r=await api(typeof data==='function'?data():data);status.textContent=(r.message||'')+' '+(r.notifications?.message||'');await load()}catch(e){status.textContent=e.message;b.disabled=false}});return b}
function render(){root.replaceChildren();const search=document.getElementById('search').value.trim().toLowerCase(),filter=document.getElementById('filter').value;const records=bookings.filter(q=>(filter==='ALL'||q.status===filter)&&[q.student_name,q.student_email,q.id,q.receipt].some(v=>String(v||'').toLowerCase().includes(search)));
 for(const q of records){const c=el('article');c.className='session-admin-card';c.append(el('h3',q.student_name+' · '+q.status),el('p',readable(q)),el('p',q.student_email+' · '+q.student_phone),el('p',q.method==='crypto'?q.quoted_usdt+' USDT · BEP20':'₹'+q.amount_inr+' · Razorpay'),el('p','Session ID: '+q.id),el('p','Receipt: '+(q.receipt||'Not submitted')),el('p','Booking: '+q.booking_status));
  if(q.method==='razorpay'&&q.status!=='PAID'){
   const label=el('label','Razorpay payment ID'),pid=el('input');pid.type='text';pid.placeholder='pay_…';pid.value=q.receipt||'';label.append(pid);c.append(label);
   const review=el('label'),check=el('input');check.type='checkbox';review.className='review';review.append(check,el('span','For old-page recovery: I verified this payment belongs to this client and is not used for any other product.'));c.append(review);
   const act=(text,kind)=>{const b=el('button',text);b.className='glass';b.addEventListener('click',async()=>{if(kind==='recover'&&!check.checked){status.textContent='Verify payment ownership and tick the recovery confirmation.';return}b.disabled=true;try{const r=await fetch('/api/admin/session-razorpay',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:kind,id:q.id,paymentId:pid.value.trim(),reviewedPayment:check.checked})});const d=await r.json();if(!r.ok||!d.ok)throw Error(d.error||'Verification unavailable.');status.textContent=d.message||d.notifications?.message||'Payment checked.';await load()}catch(e){status.textContent=e.message;b.disabled=false}});return b};
   c.append(act('Check automatic payment','verify'),act('Recover old-page payment','recover'));
  }
  if(q.status==='PAYMENT_REVIEW'){if(q.notify_error)c.append(el('p',q.notify_error));c.append(el('p','New request alert: '+(q.request_email_sent?'Accepted by email provider':'Pending')));if(!q.request_email_sent)c.append(action('Send request alert',{action:'request-alert',id:q.id}));const label=el('label');label.className='review';const check=el('input');check.type='checkbox';label.append(check,el('span','I verified the actual payment, exact amount, recipient/network or captured Razorpay payment, client ownership and no receipt reuse across any products.'));const b=el('button','CONFIRM PAYMENT & SESSION');b.className='glass';b.addEventListener('click',async()=>{if(!check.checked){status.textContent='Verify the payment and client before confirming.';return}b.disabled=true;try{const r=await api({action:'confirm',id:q.id,reviewedPayment:true});status.textContent=r.message+' '+(r.notifications?.message||'');await load()}catch(e){status.textContent=e.message;b.disabled=false}});c.append(label,b)}
  if(q.status==='PAID'){
   c.append(rescheduleControl(q));
   c.append(el('p','Customer email: '+(q.student_email_sent?'Accepted by provider':'Pending')+' · Your email: '+(q.admin_email_sent?'Accepted by provider':'Pending')));
   if(q.meet_url){const a=el('a','Open Google Meet');a.href=q.meet_url;a.target='_blank';a.rel='noopener noreferrer';c.append(a)}else{c.append(el('p','Google Meet pending. Connect Calendar for automatic creation, or paste a unique Meet link below.'));const label=el('label','Unique Google Meet link'),input=el('input');input.type='url';input.placeholder='https://meet.google.com/xxx-xxxx-xxx';label.append(input);c.append(label,action('Save meeting link',()=>({action:'meeting',id:q.id,meetUrl:input.value.trim()})))}
   if(q.notify_error)c.append(el('p',q.notify_error));c.append(action('Send / retry notifications',{action:'notify',id:q.id}));
  }
  root.append(c)
 }if(!records.length)root.append(el('p','No sessions match your filters.'));
 const counts=document.getElementById('counts');counts.replaceChildren(...['AWAITING_PAYMENT','PAYMENT_REVIEW','PAID'].map(state=>el('span',state.replaceAll('_',' ')+': '+bookings.filter(q=>q.status===state).length)));
}
async function load(){try{const d=await api();bookings=d.bookings;render()}catch(e){status.textContent=e.message}}
document.getElementById('refresh').addEventListener('click',load);document.getElementById('search').addEventListener('input',render);document.getElementById('filter').addEventListener('change',render);load();

async function automationHealth(){try{const r=await fetch('/api/admin/session-razorpay',{cache:'no-store'});const d=await r.json();if(!r.ok)throw Error();document.getElementById('automationStatus').textContent='Razorpay automatic: '+(d.automatic?'enabled':'not configured')+' · Mode: '+d.mode+' · Calendar settings: '+(d.calendarConfigured?'present':'missing')+' · Email settings: '+(d.emailConfigured?'present':'missing')+'.'}catch{document.getElementById('automationStatus').textContent='Automatic payment configuration could not be checked.'}}automationHealth();
