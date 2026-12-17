import re,sys
S='/home/claude/redesign/_src/';O='/home/claude/redesign/'
NAV=[('/free-access','Free Access'),('/learn-from-nitishfx-team','Group Classes'),('/private-mentorship','Private Coaching'),('/about','About'),('/#contact','Contact'),('/rewards','Rewards'),('/cashback','Cashback')]
def header(cur,cta=False):
    def a(h,t,new=False):
        c=' aria-current="page"' if h==cur else ''
        n='<span class="new">NEW</span>' if new and t in('Rewards','Cashback') else ''
        return f'<a href="{h}"{c}>{t}{n}</a>'
    d='\n      '.join(a(h,t,True) for h,t in NAV)
    m='\n        '.join([a('/','Home')]+[a(h,t) for h,t in NAV])
    c='<a class="glass nav-cta" href="/free-access">Get Free Access</a>' if cta else ''
    return f'''<a class="skip" href="#main">Skip to content</a><header class="site-header">
  <div class="nav-wrap">
    <a class="brand" href="/" aria-label="GOAT NitishFx home">GOAT <span>|</span> NitishFx</a>
    <nav class="desktop-nav" aria-label="Main navigation">
      {d}
    </nav>
    {c}
    <details class="menu">
      <summary aria-label="Open menu"><span>Menu</span></summary>
      <nav aria-label="Mobile navigation">
        {m}
      </nav>
    </details>
  </div>
</header>'''
FOOT='''<footer class="site-footer"><div class="footer-top"><a class="brand" href="/">GOAT <span>|</span> NitishFx.</a><p>Trading education and coaching.</p></div><nav class="social-links" aria-label="Social channels"><a href="/about">About GOAT | NFX</a><a href="https://instagram.com/nitishfx_" target="_blank" rel="noopener noreferrer">Instagram</a><a href="https://x.com/nitishfx69" target="_blank" rel="noopener noreferrer">X / Twitter</a><a href="https://wa.me/917011087210" target="_blank" rel="noopener noreferrer">WhatsApp Support</a></nav><div class="legal"><span>© 2026 GOAT | NitishFx.</span></div><p class="risk">Education only. No profit is guaranteed. Leveraged trading carries substantial risk of financial loss.</p></footer>'''
def form(kind,label,pay,done):
    return f'''<div class="enquiry-card">
  <form id="mentorshipEnquiry" data-form-type="{kind}" aria-label="{label}">
    <div class="enquiry-grid">
      <label class="nfx-application-full">Full name<input name="full_name" autocomplete="name" required minlength="2" maxlength="100" placeholder="Your full name"></label>
      <label>Email address<input name="email" type="email" autocomplete="email" required maxlength="254" placeholder="you@example.com"></label>
      <label>WhatsApp number<input name="whatsapp" type="tel" autocomplete="tel" required minlength="7" maxlength="30" placeholder="+971 …"></label>
      <label>Country<input name="country" autocomplete="country-name" required maxlength="100" placeholder="Country of residence"></label>
      <label>Trading experience<select name="trading_experience" required><option value="">Select experience</option><option value="beginner">New / less than 1 year</option><option value="1-3">1–3 years</option><option value="3-5">3–5 years</option><option value="5+">5+ years</option></select></label>
      <label class="nfx-application-full">Preferred payment method<select name="preferred_payment" required><option value="">Select a payment method</option>{pay}</select></label>
      <label class="nfx-application-full">Preferred contact time <small>(optional)</small><input name="preferred_times" maxlength="160" placeholder="Day, time and time zone"></label>
      <label class="nfx-application-full">What would you like to achieve? <small>(optional)</small><textarea name="desired_value" maxlength="800" rows="3" placeholder="Tell us about your trading goals"></textarea></label>
    </div>
    <div class="enquiry-trap" aria-hidden="true"><label>Website<input name="website" tabindex="-1" autocomplete="off"></label></div>
    <label class="enquiry-consent"><input name="consent" type="checkbox" required><span>I agree that GOAT NFX may store these details and contact me about my application.</span></label>
    <div id="enquiryVerification" aria-label="Human verification"></div>
    <p id="enquiryStatus" role="status" aria-live="polite">Loading secure verification…</p>
    <button class="glass enquiry-submit" type="submit" disabled>Submit application</button>
    <noscript><p>Enable JavaScript to submit, or email support@nitishfx.com.</p></noscript>
  </form>
  <div id="enquirySuccess" class="enquiry-success" hidden tabindex="-1">
    <h3>Application received</h3><p id="enquiryReceipt"></p><p>{done}</p>
  </div>
</div>'''
GF=form('group-classes-application','Group Classes application','<option value="razorpay">Razorpay · ₹29,000.86 (incl. 18% GST)</option><option value="crypto">USDT (BEP20) · 253.37 USDT</option>','The team will contact you with the batch schedule and arrange payment using your preferred method.')
PF=form('private-coaching-application','Private Coaching application','<option value="crypto">USDT (BEP20)</option><option value="discuss">Discuss with the team</option>','The NitishFx team will contact you about your coaching plan and arrange payment.')
FONTS='<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500;1,600&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">'
def page(out,title,desc,cur,body,cta=False,css='',js='',cls=''):
    h=f'''<!doctype html><html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#eee5e3"><meta name="description" content="{desc}"><title>{title}</title>{FONTS}{css}<link rel="stylesheet" href="/assets/css/nfx-theme.css?v=1">{js}
</head><body class="{cls}">{header(cur,cta)}{body}{FOOT}</body></html>
'''
    open(O+out,'w').write(h)
rd=lambda f:open(S+f).read()
if __name__=='__main__':
    page('index.html','Learn with GOAT | NFX | GOAT · NitishFx','Explore free access, private coaching and live group classes with the GOAT NFX Team.','/',rd('home.html'),cta=True)
    page('free-access.html','Your FREE Access | GOAT · NitishFx','Explore free market analysis and trading mentorship from GOAT NFX. Ask the NitishFx team how to get access.','/free-access',rd('free.html'))
    page('learn-from-nitishfx-team.html','Learn from the GOAT NFX Team | GOAT · NitishFx','Live group classes with the GOAT NFX Team.','/learn-from-nitishfx-team',rd('group.html').replace('@@FORM@@',GF),js='<script src="/assets/js/mentorship-enquiry.js?v=20261129-program-apps" defer></script><script type="module" src="/assets/js/elite-live.js?v=20261129-restore-only"></script>')
    page('private-mentorship.html','Private Coaching | GOAT · NitishFx','One-on-one private coaching with GOAT NitishFx.','/private-mentorship',rd('private.html').replace('@@FORM@@',PF),js='<script src="/assets/js/mentorship-enquiry.js?v=20261129-program-apps" defer></script><script src="/assets/js/private-compact.js?v=20261110-private1" defer></script><script type="module" src="/assets/js/hni-checkout.js?v=20261129-coaching"></script>')
    page('about.html','About GOAT | NFX · NitishFx','About GOAT | NFX · NitishFx.','/about',rd('about.html'),cta=True,css='<link rel="stylesheet" href="/assets/css/sniper-motion.css?v=20261029-sniper1">',js='<script src="/assets/js/about.js?v=20261029-about1" defer></script><script src="/assets/js/sniper-motion.js?v=20261029-sniper1" defer></script>')
