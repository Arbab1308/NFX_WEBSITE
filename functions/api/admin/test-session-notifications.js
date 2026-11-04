import {reply} from '../../_lib/hni-quotes.js';

// Connection testing is retired. Never create events or send test emails.
export async function onRequestPost() {
 return reply({ok:false,error:'Test meeting notifications have been disabled. Use real bookings in Command Centre.'},410);
}
