const status=document.getElementById('eliteStatus'),checkout=document.getElementById('eliteCheckout'),restore=document.getElementById('eliteRestore'),panel=document.getElementById('eliteRestorePanel');
const KEY='nfx-elite-live-checkout';let code='',interval,verificationRetry;
try{code=sessionStorage.getItem(KEY)||'';}catch{}
const el=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
async function api(data){const r=await fetch('/api/elite-x/live-checkout',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(20000)});let d;try{d=await r.json();}catch{throw Error('Enrollment is temporarily unavailable. Contact support.');}if(!r.ok||!d.ok)throw Error(d.error||'Checkout is unavailable.');return d;}
function save(value){code=value;try{value?sessionStorage.setItem(KEY,value):sessionStorage.removeItem(KEY);}catch{}}
async function verifyPayment(details={},attempt=0){
 clearTimeout(verificationRetry);
 const r=await fetch('/api/elite-x/live-verify',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code,...details})});
 const d=await r.json();if(!r.ok||!d.ok)throw Error(d.error||'Unable to verify payment. Do not pay again.');
 status.textContent=d.message;
 if(d.confirmed||d.manualReviewRequired){await load();return d;}
 if(d.paymentPending&&attempt<8){verificationRetry=setTimeout(()=>{if(document.visibilityState==='visible')verifyPayment(details,attempt+1).catch(e=>{status.textContent=e.message;});},10000);}
 return d;
}

function copy(label,value){const b=el('button',label);b.type='button';b.className='glass';b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(value);status.textContent='Copied.';}catch{status.textContent='Copy the displayed value manually.';}});return b;}
function resetButton(){const b=el('button','USE ANOTHER CHECKOUT CODE');b.type='button';b.className='glass';b.addEventListener('click',()=>{clearTimeout(verificationRetry);clearInterval(interval);save('');checkout.hidden=true;panel.open=true;restore.focus();});return b;}
async function load(){
 const q=await api({action:'load',code});clearInterval(interval);clearTimeout(verificationRetry);checkout.hidden=false;checkout.replaceChildren();
 checkout.append(el('h3','Your group enrollment'),el('p',q.name+' · '+q.email),el('p','The team will confirm the class schedule.'));
 const details=el('details'),summary=el('summary','Save your private checkout code');details.append(summary,el('code',code),copy('COPY CHECKOUT CODE',code));checkout.append(details);
 if(q.status==='PAID'){
  checkout.append(el('h3','Your seat is confirmed.'));
  if(q.joined)checkout.append(el('p','Your access has already been approved. Open the batch group from your chat list.'));
  else if(/^https:\/\/t\.me\/\+[A-Za-z0-9_-]+$/.test(q.inviteUrl||'')){const join=el('a','JOIN YOUR BATCH GROUP');join.href=q.inviteUrl;join.target='_blank';join.rel='noopener noreferrer';join.className='glass elite-primary';checkout.append(join,el('p','Open your private link and request to join. The invite admits one account. Do not forward this link.'));}
  else if(q.inviteExpired)checkout.append(el('p','Your unused invite has expired. Contact support to renew it; do not pay again.'));
  else{const retry=el('button','GET MY GROUP LINK');retry.type='button';retry.className='glass elite-primary';retry.onclick=async()=>{retry.disabled=true;try{await verifyPayment({action:'deliver'});}catch(e){status.textContent=e.message;retry.disabled=false;}};checkout.append(el('p','Your payment is verified. Your private group invite is being prepared.'),retry);}
  checkout.append(el('p',q.emailSent?'Your invite email was accepted by our email provider. Check your inbox and spam folder.':'Email delivery is pending. Your group link will also appear here when ready.'),el('p','The invite expires 24 hours after issue. Keep it private.'));
  return;
 }
 if(q.status==='PAYMENT_REVIEW'){
  checkout.append(el('h3','Payment receipt received.'),el('p',q.method==='crypto'?'Your USDT transfer is being reviewed. After verification, your private group link appears here and is emailed. Do not pay again.':'Your receipt is saved. Check the captured payment to confirm your seat and receive the group invite. Do not pay again.'));
  const refresh=el('button',q.method==='razorpay'?'CHECK PAYMENT & GET GROUP LINK':'REFRESH ENROLLMENT STATUS');refresh.type='button';refresh.className='glass elite-primary';refresh.onclick=async()=>{refresh.disabled=true;try{if(q.method==='razorpay')await verifyPayment({paymentId:q.receipt});else await load();}catch(e){status.textContent=e.message;refresh.disabled=false;}};checkout.append(refresh);return;
 }
 if(q.status==='CANCELLED'){checkout.append(el('p','This enrollment was cancelled. Contact support if you already paid.'),resetButton());return;}
 const amount=el('p',q.method==='crypto'?q.quotedUSDT+' USDT':'₹'+q.amountINR);amount.className='checkout-amount';checkout.append(amount);
 const timer=el('p');timer.className='elite-countdown';checkout.append(timer);
 const instructions=el('div');checkout.append(instructions);
 if(q.method==='crypto'&&q.wallet){instructions.append(el('strong','BNB Smart Chain (BEP20) only'));
  if(q.wallet.toLowerCase()==='0x3dac1ec8dfa8cadd3cbac7ca333d536aad79bf7f'){const img=el('img');img.src='assets/images/usdt-bep20-receive.png';img.alt='Receiving wallet QR. Select USDT and BNB Smart Chain BEP20 in your wallet.';img.width=250;img.height=250;instructions.append(img);}
  instructions.append(el('p','Receiving address'),el('code',q.wallet),copy('COPY RECEIVING ADDRESS',q.wallet),copy('COPY USDT AMOUNT',q.quotedUSDT),el('p','Send exactly this USDT amount on BEP20. Network fees are separate. The QR contains only the receiving address; enter the amount and network yourself.'));
 }
 const tick=()=>{const left=q.holdUntil-Math.floor(Date.now()/1000);if(left<=0){instructions.hidden=true;timer.textContent='Checkout hold expired. Do not pay now. If already paid, submit the receipt below and contact support.';clearInterval(interval);}else{timer.textContent='Seat held for '+Math.floor(left/60)+':'+String(left%60).padStart(2,'0')+'. Complete payment before the hold ends.';}};tick();interval=setInterval(tick,1000);
 if(!q.wallet&&!q.expired&&q.method==='crypto')instructions.append(el('p','Payment instructions are unavailable. Contact support before paying.'));
 const label=el('label',q.method==='crypto'?'After payment, paste the transaction hash':'Enter your previous payment ID');const receipt=el('input');receipt.placeholder=q.method==='crypto'?'0x…':'pay_…';receipt.autocomplete='off';label.append(receipt);const submit=el('button',q.method==='crypto'?'SUBMIT RECEIPT FOR VERIFICATION':'VERIFY PAYMENT & GET GROUP LINK');submit.type='button';submit.className='glass elite-primary';submit.addEventListener('click',async()=>{submit.disabled=true;try{if(q.method==='razorpay'){await verifyPayment({paymentId:receipt.value.trim()});}else{const d=await api({action:'submit',code,receipt:receipt.value.trim()});status.textContent=d.message;await load();}}catch(e){status.textContent=e.message;submit.disabled=false;}});checkout.append(label,submit);
 if(q.expired)checkout.append(resetButton());
 if(q.method==='razorpay'){const check=el('button','I ALREADY PAID — CHECK PAYMENT');check.type='button';check.className='glass';check.onclick=async()=>{check.disabled=true;try{await verifyPayment();}catch(e){status.textContent=e.message;}finally{check.disabled=false;}};checkout.append(check);}
 const refresh=el('button','REFRESH ENROLLMENT STATUS');refresh.type='button';refresh.className='glass';refresh.addEventListener('click',()=>load().catch(e=>status.textContent=e.message));checkout.append(refresh);
}
document.getElementById('eliteRestoreButton').addEventListener('click',async()=>{
 const value=restore.value.trim();
 if(!/^[a-f0-9]{64}$/.test(value)){status.textContent='Enter the full private checkout code.';return;}
 const previous=code;
 save(value);
 try{await load();status.textContent='Checkout restored.';}catch(e){save(previous);status.textContent=e.message;}
});
if(code){try{await load();}catch(e){status.textContent=e.message;}}
