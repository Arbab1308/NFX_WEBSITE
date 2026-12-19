// Customer checkout shows ONE destination only. Token-contract metadata stays off the UI.
export const QR_RECEIVING_WALLET='0x3dac1ec8dfa8cadd3cbac7ca333d536aad79bf7f';
export function paymentPresentation(q,now=Date.now()){
 if(!q||q.currency!=='USDT'||q.network!=='BNB Smart Chain (BEP20)'||!/^0x[a-fA-F0-9]{40}$/.test(q.wallet||'')||!/^[1-9]\d{0,6}(?:\.\d{1,6})?$/.test(q.amount||''))throw Error('Payment details are unavailable. Contact the team before sending.');
 if(!Number.isSafeInteger(q.expiresAt)||q.expiresAt*1000<=now)throw Error('This quote has expired. Request a fresh quote before paying.');
 return {amount:q.amount,wallet:q.wallet,expiresAt:q.expiresAt,showQR:q.wallet.toLowerCase()===QR_RECEIVING_WALLET};
}
if(typeof document!=='undefined')(()=>{
 'use strict';
 const form=document.getElementById('quoteLookup'),status=document.getElementById('quoteStatus'),details=document.getElementById('quoteDetails');if(!form)return;
 const endpoint='/api/hni/checkout';let busy=false,expiryTimer=null,checkActiveQuote=()=>{};
 const node=(tag,text,cls)=>{const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e};
 const stopTimer=()=>{if(expiryTimer!==null){clearInterval(expiryTimer);expiryTimer=null}};
 function copyButton(label,text){const b=node('button',label,'glass payment-copy');b.type='button';b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(text);b.textContent='COPIED';status.textContent='Copied. Select BNB Smart Chain (BEP20) in your wallet before sending.'}catch{status.textContent='Copy is unavailable in this browser. Select and copy the '+(label.includes('AMOUNT')?'amount':'receiving address')+' shown below.'}});return b}
 async function call(data){const r=await fetch(endpoint,{method:'POST',credentials:'same-origin',cache:'no-store',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});let d;try{d=await r.json()}catch{throw Error('Private checkout is not active yet. Contact the team.')}if(!r.ok||!d.ok)throw Error(d.error||'Unable to load quote.');return d}
 form.addEventListener('submit',async e=>{
  e.preventDefault();if(busy)return;busy=true;stopTimer();checkActiveQuote=()=>{};const load=form.querySelector('button');load.disabled=true;details.hidden=true;details.replaceChildren();status.textContent='Loading your payment details…';const code=form.elements.code.value.trim().toLowerCase();
  try{
   const {quote:q}=await call({action:'load',code});
   if(q?.status==='PAID'){status.textContent='Payment confirmed by the team. We will arrange your mentorship schedule by email.';return}
   if(q?.status==='PAYMENT_REVIEW'){status.textContent='Receipt received. The team is reviewing your payment; enrollment is not confirmed yet.';return}
   if(q?.status!=='AWAITING_PAYMENT')throw Error('This quote is unavailable. Contact the team.');
   const view=paymentPresentation(q);status.textContent='Your quote is ready. Follow the three steps below.';
   const top=node('div',null,'payment-summary');top.append(node('span','YOUR PRIVATE COACHING QUOTE','payment-eyebrow'),node('h3',view.amount+' USDT','payment-amount'),node('span','USDT · BNB Smart Chain (BEP20)','payment-network'),node('p','Quote expires: '+new Date(view.expiresAt*1000).toLocaleString(),'payment-expiry'));details.append(top);
   const first=node('section',null,'payment-step');first.append(node('h4','1. Use this amount and network'),node('p','Select USDT on BNB Smart Chain (BEP20) in your wallet. Enter the exact amount shown above.'),copyButton('COPY AMOUNT',view.amount));details.append(first);
   const second=node('section',null,'payment-step');second.append(node('h4','2. Scan or copy your payment address'));
   if(view.showQR){const figure=node('figure',null,'payment-qr');const img=node('img');img.src='assets/images/usdt-bep20-receive.png?v=20261029-qr1';img.alt='QR code containing the receiving wallet address only';img.width=444;img.height=444;figure.append(img,node('figcaption','Scan this receiving address in your wallet.'));second.append(figure)}
   second.append(node('label','PAYMENT ADDRESS','payment-address-label'),node('p',view.wallet,'checkout-wallet payment-wallet'),copyButton('COPY PAYMENT ADDRESS',view.wallet),node('p','The QR contains the address only. Choose BEP20 and enter '+view.amount+' USDT yourself. Network fees are separate.','payment-note'));
   if(!view.showQR)second.lastChild.textContent='Copy the payment address above. Choose BEP20 and enter '+view.amount+' USDT. Network fees are separate. A matching QR is not available for this address.';
   details.append(second);
   const third=node('section',null,'payment-step');third.append(node('h4','3. After paying, submit your receipt'),node('p','Copy the transaction hash (TXID) from your wallet’s transfer history and paste it below.'));
   const receipt=node('form',null,'payment-receipt');const label=node('label','Transaction hash / TXID');label.htmlFor='hniTxHash';const tx=node('input');tx.id='hniTxHash';tx.name='txHash';tx.required=true;tx.pattern='0x[a-fA-F0-9]{64}';tx.maxLength=66;tx.placeholder='Paste transaction hash (0x…)';tx.autocomplete='off';tx.spellcheck=false;const submit=node('button','SUBMIT PAYMENT RECEIPT','glass');submit.type='submit';receipt.append(label,tx,submit);
   receipt.addEventListener('submit',async ev=>{ev.preventDefault();if(Date.now()>=view.expiresAt*1000){status.textContent='This quote has expired. If you already sent funds, email support@nitishfx.com with your TXID. Do not send again.';return}submit.disabled=true;try{const d=await call({action:'submit',code,txHash:tx.value.trim()});if(d.status!=='PAYMENT_REVIEW'&&d.status!=='PAID')throw Error('Unable to confirm receipt submission. Contact the team.');status.textContent=d.status==='PAID'?'Payment confirmed by the team. We will arrange your mentorship schedule by email.':'Receipt submitted. The team will verify your payment and email you. Do not pay again.';stopTimer();checkActiveQuote=()=>{};details.hidden=true;form.elements.code.value=''}catch(err){status.textContent=err.message}finally{submit.disabled=false}});
   third.append(receipt,node('p','A submitted receipt is not payment or enrollment confirmation. The team reviews the actual transfer.','payment-note'));details.append(third);
   details.hidden=false;
   const expiryCheck=()=>{if(Date.now()<view.expiresAt*1000)return;stopTimer();details.hidden=true;status.textContent='This quote has expired. Request a fresh quote before paying. If you already paid, email your TXID to support@nitishfx.com; do not send again.'};
   checkActiveQuote=expiryCheck;expiryTimer=setInterval(expiryCheck,1000);expiryCheck();
  }catch(err){status.textContent=err.message}finally{busy=false;load.disabled=false}
 });
 window.addEventListener('pagehide',stopTimer);
 window.addEventListener('pageshow',()=>{checkActiveQuote();if(!details.hidden&&expiryTimer===null)expiryTimer=setInterval(checkActiveQuote,1000)});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkActiveQuote()});
})();
