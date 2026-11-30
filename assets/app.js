{
const ICONS = {"chevron-down": "<path d=\"m6 9 6 6 6-6\"></path>", "arrow-up-right": "<path d=\"M7 7h10v10\"></path><path d=\"M7 17 17 7\"></path>", "building2": "<path d=\"M10 12h4\"></path><path d=\"M10 8h4\"></path><path d=\"M14 21v-3a2 2 0 0 0-4 0v3\"></path><path d=\"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2\"></path><path d=\"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16\"></path>", "arrow-right": "<path d=\"M5 12h14\"></path><path d=\"m12 5 7 7-7 7\"></path>", "heart-handshake": "<path d=\"M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052 2.12 2.12 0 0 0-.004-3 2.124 2.124 0 1 0 3-3 2.124 2.124 0 0 0 3.004 0 2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0 2 2 0 0 1 0-2.828l2.823-2.762\"></path>", "bitcoin": "<path d=\"M11.767 19.089c4.924.868 6.14-6.025 1.216-6.894m-1.216 6.894L5.86 18.047m5.908 1.042-.347 1.97m1.563-8.864c4.924.869 6.14-6.025 1.215-6.893m-1.215 6.893-3.94-.694m5.155-6.2L8.29 4.26m5.908 1.042.348-1.97M7.48 20.364l3.126-17.727\"></path>", "shopping-bag": "<path d=\"M16 10a4 4 0 0 1-8 0\"></path><path d=\"M3.103 6.034h17.794\"></path><path d=\"M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z\"></path>", "sprout": "<path d=\"M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3\"></path><path d=\"M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4\"></path><path d=\"M5 21h14\"></path>", "hard-hat": "<path d=\"M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5\"></path><path d=\"M14 6a6 6 0 0 1 6 6v3\"></path><path d=\"M4 15v-3a6 6 0 0 1 6-6\"></path><rect x=\"2\" y=\"15\" width=\"20\" height=\"4\" rx=\"1\"></rect>", "menu": "<path d=\"M4 5h16\"></path><path d=\"M4 12h16\"></path><path d=\"M4 19h16\"></path>", "check": "<path d=\"M20 6 9 17l-5-5\"></path>", "pause": "<rect x=\"14\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\"></rect><rect x=\"5\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\"></rect>", "compass": "<circle cx=\"12\" cy=\"12\" r=\"10\"></circle><path d=\"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z\"></path>", "trending-up": "<path d=\"M16 7h6v6\"></path><path d=\"m22 7-8.5 8.5-5-5L2 17\"></path>", "shield-check": "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"></path><path d=\"m9 12 2 2 4-4\"></path>", "network": "<rect x=\"16\" y=\"16\" width=\"6\" height=\"6\" rx=\"1\"></rect><rect x=\"2\" y=\"16\" width=\"6\" height=\"6\" rx=\"1\"></rect><rect x=\"9\" y=\"2\" width=\"6\" height=\"6\" rx=\"1\"></rect><path d=\"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3\"></path><path d=\"M12 12V8\"></path>", "phone": "<path d=\"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384\"></path>", "mail": "<path d=\"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7\"></path><rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\"></rect>", "circle-check": "<circle cx=\"12\" cy=\"12\" r=\"10\"></circle><path d=\"m9 12 2 2 4-4\"></path>", "file-text": "<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\"></path><path d=\"M14 2v5a1 1 0 0 0 1 1h5\"></path><path d=\"M10 9H8\"></path><path d=\"M16 13H8\"></path><path d=\"M16 17H8\"></path>", "x": "<path d=\"M18 6 6 18\"></path><path d=\"m6 6 12 12\"></path>", "store": "<path d=\"m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7\"></path><path d=\"M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8\"></path><path d=\"M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4\"></path><path d=\"M2 7h20\"></path><path d=\"M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7\"></path>", "utensils": "<path d=\"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2\"></path><path d=\"M7 2v20\"></path><path d=\"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7\"></path>", "briefcase": "<path d=\"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16\"></path><rect width=\"20\" height=\"14\" x=\"2\" y=\"6\" rx=\"2\"></rect>", "users": "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"></path><circle cx=\"9\" cy=\"7\" r=\"4\"></circle><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"></path><path d=\"M16 3.13a4 4 0 0 1 0 7.75\"></path>", "play": "<polygon points=\"6 3 20 12 6 21 6 3\"></polygon>"};
const ic = (n, s = 18, sw = 2, cls = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-${n}${cls ? ' ' + cls : ''}" aria-hidden="true">${ICONS[n]}</svg>`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- content ---------- */
const PHONE = '(818) 555-0142', EMAIL = 'hello@fluentialgroup.com';
const AREAS = [
 {k:'tax', n:'Tax Fluential', icon:'file-text', live:true, line:'Tax planning and returns', short:'Taxes planned through the year, not discovered in April.',
  card:'Understand your taxes, not just pay them. Planning through the year and returns built on clean books.',
  eyebrow:'YOUR TAXES. PLANNED, NOT DREADED.', title:['Tax','Fluential.'],
  intro:'Most business owners only hear about their taxes once a year, usually as a bill they didn’t see coming. We plan ahead with you, so you keep more of what you earn and tax time holds no surprises.',
  priorities:['Planning through the year','Returns prepared from clean books','Notices handled for you'],
  overviewTitle:['Your preparer files what happened.','We help you plan what happens next.'], promise:'Understand your taxes,<br>not just pay them.',
  overview:['Taxes touch every part of your business: how you pay yourself, how your books are kept, when you buy equipment and how you’re set up. Looking at them once a year leaves money on the table.','Every engagement starts with your return and your books together, so the plan is built on numbers you can trust, and you understand what you’re signing.'],
  groups:[['Tax planning','Through the year. Keep more of what you earn.',['Two or three planning meetings a year','Quarterly estimated payments reviewed','Year-end planning before the deadline','Owner pay and entity setup reviewed','Sales tax advice']],['Tax returns','Once a year. Done right and explained.',['Sole proprietor and single-member LLC returns','S corporation and partnership returns','Corporation returns','Owners’ personal returns','California returns']],['Ongoing support','When something comes up.',['Sales tax filings','IRS and California notices','Year-end 1099s, with W-9s collected','Answers when you need them']]],
  prepText:'A useful first look starts with last year’s return, your books and the decisions ahead of you.',
  prep:['Last year’s business and personal tax returns','Access to your books, or a P&L and balance sheet','Any IRS or California notices','Payroll and sales tax filings'],
  faqs:[['Do I need to switch preparers?','No. Many owners start with a diagnostic while keeping their current preparer, then decide what they want from there.'],['Is it too late to plan for this year?','Usually not. Year-end planning still has room before December 31, and some decisions can be made until the return is filed.'],['What if my books aren’t clean?','That’s common. The diagnostic shows how much cleanup a return needs, and Cash Fluential can get the books right and keep them that way.'],['Will you explain my return to me?','Yes. Every return is reviewed with you in plain language, so you understand what you’re signing and what to plan for next year.']],
  sources:[['IRS: Tax guide for small business','https://www.irs.gov/publications/p334'],['IRS: Starting a business and keeping records','https://www.irs.gov/publications/p583']],
  closing:'Make tax time part of a bigger plan.'},
 {k:'cash', n:'Cash Fluential', icon:'trending-up', live:true, line:'Books and cash flow', short:'Clean books and cash flow clear enough to decide with.',
  card:'Know your numbers. Know what to do next. Clean books, clear cash flow and the few numbers that matter.',
  eyebrow:'YOUR NUMBERS. CLEAR ENOUGH TO DECIDE WITH.', title:['Cash','Fluential.'],
  intro:'For owners who make money but don’t know where it goes. Clean books, clear cash flow, and the two or three numbers that actually run your business.',
  priorities:['Books closed every month','Cash flow you can see','The few numbers that matter'],
  overviewTitle:['Your bookkeeper records what happened.','We tell you what it means.'], promise:'Know your numbers.<br>Know what to do next.',
  overview:['Sales can be strong while cash stays tight. Without clean books, you’re hiring, pricing and growing on gut feel, and finding problems after they’ve already cost you.','We get your books current and right, keep them that way every month, and walk you through what they’re telling you and what to do next.'],
  groups:[['Cleanup and setup','One time. Get current and get it right.',['Catch up unrecorded transactions','Reconcile every bank, card and loan account','Fix miscategorized entries','Connect bank feeds and your point-of-sale','A P&L and balance sheet you can trust']],['Monthly bookkeeping','Every month. Books that stay right.',['Transactions coded and kept current','Bank and credit card reconciliations','Books closed by the 15th','Monthly P&L and balance sheet','Ready for tax time at year end']],['Bookkeeping plus insight','Every month. Know what to do next.',['Everything in monthly bookkeeping','An annual budget','Cash flow analysis','Budget versus actual','A monthly review call']]],
  prepText:'A useful first look starts with your books, your statements and how money moves through a typical month.',
  prep:['Access to your bookkeeping software','Bank, card and loan statements','Your point-of-sale reports','Last year’s tax return'],
  faqs:[['How far behind is too far?','There’s no too far. We catch up as many months as needed, oldest first, until the books are current and reconciled.'],['Do I have to use QuickBooks?','QuickBooks Online is what we know best, and we can work with what you have. If a change would help, we’ll explain why before making it.'],['What are the “two or three numbers”?','It depends on your business: sales per labor hour for a coffee shop, gross margin and inventory turns for a store, food and labor cost for a restaurant.'],['Will I have to learn accounting?','No. We explain your numbers in plain language. You should know your business as well as you know your craft, without an accounting degree.']],
  sources:[['IRS: Starting a business and keeping records','https://www.irs.gov/publications/p583'],['IRS: Accounting periods and methods','https://www.irs.gov/publications/p538']],
  closing:'Make your next decision with numbers you trust.'},
 {k:'hr', n:'HR Fluential', icon:'users', live:false, line:'People, hiring and payroll', short:'People hired, paid and managed the right way.',
  card:'Your people, hired, paid and managed the right way, with California’s rules checked.',
  eyebrow:'COMING SOON', title:['HR','Fluential.'],
  intro:'California has some of the strictest employment rules in the country. We get your handbook, paperwork and payroll right, so you can focus on running your business.',
  priorities:['A current handbook','Payroll done right','California rules checked'],
  overviewTitle:['Most owners find HR problems after something goes wrong.','We help you find them first.'], promise:'Your people, hired, paid<br>and managed the right way.',
  overview:['Meal and rest breaks, overtime, sick leave, final pay and worker classification: one mistake can turn into a claim. Most small businesses don’t have anyone watching.','HR Fluential gives you that someone, starting with a compliance check that shows what’s in place, what’s at risk and what it would take to fix.'],
  groups:[['HR setup','One time. Get compliant.',['Employee handbook written or updated','Written policies for leave, timekeeping and breaks','Hiring paperwork and offer letter templates','Workers’ comp and safety plans in place']],['Payroll','Every pay period. Done right.',['Payroll run each pay period','Payroll tax filings and payments','New-hire reporting to the state','Year-end W-2s']],['Payroll plus HR support','Every month. Someone to call.',['Everything in payroll','On-call help with HR questions','Paperwork for every hire and exit','Annual handbook update for new laws']]],
  prepText:'When HR Fluential opens, a first look starts with your handbook, your team and how you pay them.',
  prep:['Your employee handbook, if you have one','A list of employees and contractors','Your payroll provider and pay schedule','Any HR questions you’ve been putting off'],
  faqs:[['When will HR Fluential open?','We’re starting with Tax and Cash Fluential. Tell us on the diagnostic form that people and payroll matter to you, and we’ll reach out first.'],['Can you look at my payroll now?','Payroll shows up in every diagnostic, because it touches your taxes and your books. We’ll flag what we see.']],
  sources:[['IRS: Employer’s tax guide','https://www.irs.gov/publications/p15'],['IRS: Independent contractor or employee','https://www.irs.gov/businesses/small-businesses-self-employed/independent-contractor-self-employed-or-employee']],
  closing:'Get your people side right before it becomes a problem.'},
 {k:'ops', n:'Ops Fluential', icon:'network', live:false, line:'Systems, metrics and rhythm', short:'Systems, numbers and rhythm that run without you.',
  card:'A business that runs without you in the building: vision, priorities, numbers and a weekly rhythm.',
  eyebrow:'COMING SOON', title:['Ops','Fluential.'],
  intro:'Vision, priorities, the right numbers and a weekly rhythm, so your team knows what matters and you stop being the bottleneck.',
  priorities:['A clear vision','A CEO dashboard','A weekly rhythm'],
  overviewTitle:['Most owners are the system.','We help you build one.'], promise:'A business that runs<br>without you in the building.',
  overview:['Every question, every decision and every problem lands on your desk. There’s no rhythm, so the urgent always beats the important.','Ops Fluential starts with your numbers and your vision, then builds the priorities, dashboard and meeting rhythm to carry them out.'],
  groups:[['Coaching','Six months or more. You run it; we keep you on track.',['A call every other week','Your vision and flywheel','Priorities, numbers and ownership','A weekly meeting rhythm']],['Build work','When you want it done for you.',['CEO dashboard from your books and point-of-sale','Standard operating procedures','Software and subscription audit','Weekly meeting setup']],['Fractional COO','Operations leadership without the full-time hire.',['Runs your operating rhythm','Holds the team accountable','Improves processes','Plans for growth']]],
  prepText:'When Ops Fluential opens, a first look starts with your numbers and a picture of who owns what.',
  prep:['Your last 12 months of books','Your point-of-sale reports','A list of your team and who owns what','The decisions that always land on your desk'],
  faqs:[['When will Ops Fluential open?','We’re starting with Tax and Cash Fluential. Tell us on the diagnostic form that operations matter to you, and we’ll reach out first.'],['Why start with the numbers?','Clean books show where the business really is. Operations work built on guesses tends to fix the wrong things first.']],
  sources:[],
  closing:'Build a business that runs without you in the building.'}
];
const CATS = [
 {k:'retail', n:'Retail Stores', icon:'store', msg:'You know what sells on the floor. You should know what it earns after rent and payroll.'},
 {k:'contractors', n:'Contractors & Trades', icon:'hard-hat', msg:'You price every job. Do you know which ones actually make money?'},
 {k:'restaurants', n:'Restaurants & Food', icon:'utensils', msg:'Your margins are measured in pennies. You should see where every one goes.'},
 {k:'services', n:'Professional Services', icon:'briefcase', msg:'You bill for your expertise. You should know what your own business really earns.'},
 {k:'real-estate', n:'Real Estate Investors', icon:'building2', msg:'Every property should show its own cash flow, and its taxes should be planned, not discovered.'},
 {k:'ecommerce', n:'E-Commerce Businesses', icon:'shopping-bag', msg:'Sales tax in every state, platform fees, inventory. You should know what each order really nets.'}
];
const STAGES = {Startup:['Set it up right from day one, so you build on solid ground instead of guessing.','cash'],'Getting going':['Cash is tight and the books are falling behind. You don’t have to figure it out alone.','cash'],Established:['You’ve spent years building this business. You shouldn’t still be the only one holding it together.','tax'],Stalled:['Working harder for the same result? The reason is usually already in the numbers.','tax'],Growing:['A second location, more staff, more cash going out. Grow with numbers you can trust.','cash']};
const STEPS = [['Diagnostic','Send us last year’s return and your books. We review them together and record a short walkthrough of what we found.'],['Follow-up call','We walk through the finding with you and recommend where to start, in plain language.'],['Get it right','We clean up what needs it and set things up so they stay right.'],['Stay fluent','Monthly books, planning through the year, and one team watching the whole picture.']];
const FAQ = [['What do I need to send?','Last year’s business tax return and access to your books, or a P&L and balance sheet. We’ll set up a secure way to share them; please don’t email them.'],['I already have an accountant. Is that a problem?','Not at all. Many owners come to us because their preparer files and then disappears until next year. The diagnostic shows what you’re getting today and what you could be getting.'],['My books are a mess. Should I clean them up first?','No. That’s what the diagnostic is for. We’ll tell you how far behind they are and what it takes to get them right.'],['Do you work in person?','Most work happens remotely. We serve Los Angeles, Ventura, Orange and Riverside counties, and can meet in person in some areas.'],['Do I have to sign up for anything after?','No. You get the written finding and the walkthrough either way. If you want help with what we found, we’ll talk about it on the follow-up call.']];
const DISCLAIMER = 'General educational information, not individualized tax, legal, or financial advice. Tax laws change, and federal and state rules may differ. No specific savings or outcome is guaranteed.';
const area = k => AREAS.find(a => a.k === k);

/* ---------- shared pieces ---------- */
const brand = () => `<span class="brand"><span class="brand-mark">F<span></span></span><span class="brand-name">Fluential<small>GROUP</small></span></span>`;
const bookBtn = (text = 'Book a Diagnostic', white = false) => `<button class="button ${white ? 'button-white' : ''}" data-book>${esc(text)}${ic('arrow-up-right', 18)}</button>`;
let motion = true;
const hero = o => `<section class="hero ${o.cls || ''}"><img class="hero-motion" alt="" aria-hidden="true" src="/graphics/${motion ? 'financial-motion' : 'financial-still'}.svg"><div class="hero-glow"></div>
 <div class="container hero-inner"><div class="hero-copy">
  ${o.crumbs ? `<nav class="client-breadcrumb" aria-label="Breadcrumb">${o.crumbs.map((c, i) => i < o.crumbs.length - 1 ? `<a href="${c[1]}">${esc(c[0])}</a><span>/</span>` : `<span aria-current="page">${esc(c[0])}</span>`).join('')}</nav>` : ''}
  <div class="hero-eyebrow"><span></span>${esc(o.eyebrow)}</div>
  <h1>${esc(o.title[0])}<span>${esc(o.title[1])}</span></h1>
  <p class="hero-intro">${o.intro}</p>
  ${o.pillars ? `<div class="hero-pillars">${o.pillars.map(p => `<span>${ic('check', 15)}${esc(p)}</span>`).join('')}</div>` : ''}
  <div class="hero-actions">${bookBtn(o.cta || 'Book a Diagnostic', true)}<a class="text-button" href="${o.linkHref}">${esc(o.link)}${ic('arrow-right', 18)}</a></div>
 </div><div class="hero-side-label"><span>YOUR BUSINESS.</span><span>ONE TEAM.</span><span>THE WHOLE PICTURE.</span></div></div>
 <div class="hero-bottom container"><span>FLUENT IN YOUR WHOLE BUSINESS</span><button class="motion-button" data-motion aria-label="${motion ? 'Pause' : 'Play'} hero animation">${ic(motion ? 'pause' : 'play', 12)} ${motion ? 'Pause' : 'Play'} animation</button></div></section>`;
const heading = (eyebrow, a, b, p, split = true, extra = '') => `<div class="section-heading ${split ? 'split' : ''}"><div><span class="eyebrow">${esc(eyebrow)}</span><h2>${esc(a)}<br><em>${esc(b)}</em></h2></div>${p ? `<p>${esc(p)}</p>` : ''}${extra}</div>`;
const areaCards = (exclude) => `<div class="audience-grid two">${AREAS.filter(a => a.k !== exclude).map(a => `<a href="/${a.k}" class="audience-card">${ic(a.icon, 29, 1.5)}${ic('arrow-up-right', 19, 2, 'audience-arrow')}<h3>${esc(a.n)}${a.live ? '' : '<span class="soon">COMING SOON</span>'}</h3><p>${esc(a.card)}</p><span class="card-link">Explore ${esc(a.n)}${ic('arrow-right', 14)}</span></a>`).join('')}</div>`;
const catCards = () => `<div class="audience-grid">${CATS.map(c => `<a href="/who-we-help#${c.k}" class="audience-card">${ic(c.icon, 29, 1.5)}${ic('arrow-up-right', 19, 2, 'audience-arrow')}<h3>${esc(c.n)}</h3><p>${esc(c.msg)}</p><span class="card-link">Find your starting point${ic('arrow-right', 14)}</span></a>`).join('')}</div>`;
const steps = (list, cls = 'four') => `<div class="steps ${cls}">${list.map((s, i) => `<article><span>${String(i + 1).padStart(2, '0')}</span><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></article>`).join('')}</div>`;
const faqList = list => `<div class="faq-list">${list.map((f, i) => `<details><summary><span class="faq-number">${String(i + 1).padStart(2, '0')}</span><span>${esc(f[0])}</span>${ic('chevron-down', 18)}</summary><p>${esc(f[1])}</p></details>`).join('')}</div>`;
const resources = src => `<section class="client-resources"><div class="container"><div><span class="eyebrow">${src.length ? 'FURTHER READING' : 'PLEASE NOTE'}</span>${src.length ? `<div class="resource-links">${src.map(s => `<a href="${s[1]}" target="_blank" rel="noopener noreferrer">${esc(s[0])}${ic('arrow-up-right', 14)}</a>`).join('')}</div>` : ''}</div><p>${DISCLAIMER}</p></div></section>`;
const consultation = (h1 = 'A clearer business starts', h2 = 'with a diagnostic.', withForm = false) => `<section class="section consultation" id="contact"><div class="container editorial"><div>
  <span class="eyebrow">LET’S TALK ABOUT YOUR BUSINESS</span><h2>${esc(h1)}<br><em>${esc(h2)}</em></h2>
  <p class="section-subcopy">Send us last year’s return and your books. We’ll show you where you can save, where you’re at risk, and what to do first.</p>
  <div class="contact-line">${ic('phone', 18)}<span>${PHONE}</span></div><div class="contact-line">${ic('mail', 18)}<span>${EMAIL}</span></div>
  <small class="preview-note">Sample only. Contact details are shown for layout review.</small></div>
 <div class="consult-panel"><span class="eyebrow">YOUR FIRST STEP</span><h3>Book a Diagnostic</h3><p>Last year’s return and your books, reviewed together.</p>
  <div class="consult-feature">${ic('circle-check', 19)}A written finding</div><div class="consult-feature">${ic('circle-check', 19)}A short video walkthrough</div><div class="consult-feature">${ic('circle-check', 19)}A follow-up call to talk it over</div>
  ${withForm ? form('page') : `${bookBtn('Book Your Diagnostic')}<small>Preview form only · No information is sent</small>`}</div></div></section>`;
const closing = (h, sub = 'Start with a diagnostic of last year’s return and your books.') => `<section class="closing"><img alt="" src="/graphics/financial-still.svg"><div class="container closing-inner"><div><span class="eyebrow">CLARITY TODAY. CONFIDENCE TOMORROW.</span><h2>${h}</h2><p>${esc(sub)}</p></div>${bookBtn('Book Your Diagnostic', true)}</div></section>`;
const form = id => `<form class="fg-form" data-form="${id}" novalidate>
 <div class="form-row"><label>Your name<input name="nm" autocomplete="name" placeholder="Your name"><span class="fg-err"></span></label><label>Business name<input name="bz" autocomplete="organization" placeholder="Your business"><span class="fg-err"></span></label></div>
 <div class="form-row"><label>Email address<input name="em" type="email" autocomplete="email" placeholder="you@example.com"><span class="fg-err"></span></label><label>Phone (optional)<input name="ph" type="tel" autocomplete="tel" placeholder="(555) 555-5555"></label></div>
 <div class="form-row"><label>Kind of business<select name="ct"><option value="">Choose one</option>${CATS.map(c => `<option>${esc(c.n)}</option>`).join('')}<option>Other</option></select><span class="fg-err"></span></label>
 <label>Annual revenue<select name="rv"><option value="">Choose one</option><option>Under $300K</option><option>$300K to $1M</option><option>$1M to $5M</option><option>Over $5M</option></select><span class="fg-err"></span></label></div>
 <label>Bookkeeping software<select name="sw"><option>QuickBooks Online</option><option>QuickBooks Desktop</option><option>Xero</option><option>Spreadsheets</option><option>None yet</option><option>Other</option></select></label>
 <fieldset><legend>Where does it hurt most?</legend><div class="fg-pills">${['Taxes','Books and cash flow','People and payroll','Operations'].map(x => `<label><input type="checkbox" name="hurt" value="${x}">${x}</label>`).join('')}</div></fieldset>
 <label>Anything else we should know?<textarea name="ms" rows="3" placeholder="For example: my accountant files and disappears until next year."></textarea></label>
 <button class="button" type="submit">Request My Diagnostic${ic('arrow-up-right', 17)}</button>
 <small class="preview-note">Preview form only · No information is sent. Please don’t enter tax returns, account numbers or Social Security numbers.</small></form>`;

/* ---------- pages ---------- */
const P = {};
P['/'] = () => hero({eyebrow:'CLIENT ADVISORY FOR BUSINESS OWNERS', title:['Fluent in your','whole business.'], intro:'You started with a dream. You shouldn’t have to carry it alone. We help you get <strong>confident in your numbers and clear on your next move</strong>, so you’re free to focus on what you love.', pillars:['Tax','Cash','HR','Ops'], link:'See How It Works', linkHref:'/how-it-works'})
 + `<section class="pillar-section" id="areas"><div class="container"><div class="pillars-heading"><span class="eyebrow">FOUR AREAS OF YOUR BUSINESS</span><span>One team that sees the whole picture</span></div>
   <div class="pillar-grid">${AREAS.map(a => `<article><a href="/${a.k}">${ic(a.icon, 27, 1.5)}<h3>${esc(a.n)}${a.live ? '' : '<span class="soon">SOON</span>'}</h3><p>${esc(a.short)}</p></a></article>`).join('')}</div></div></section>`
 + `<section class="section mint mission"><div class="container editorial"><div><span class="eyebrow">OUR WHY</span><h2>Your dream.<br>Your whole business.<br><em>Never carried alone.</em></h2></div>
   <div class="editorial-copy"><p class="large-copy">Your bookkeeper, your tax preparer and your payroll company each see one piece. <strong>Nobody is watching the whole picture,</strong> so the problems that sink a business go unnoticed until they’re expensive.</p><p>Fluential Group is one team that sees all of it: your taxes, your books and cash flow, your people and your operations. Start wherever it hurts most. Everything connects back to the whole.</p><a href="/about" class="inline-link">Meet Fluential Group${ic('arrow-up-right', 19)}</a></div></div></section>`
 + `<section class="section clients" id="clients"><div class="container">${heading('WHO WE HELP', 'Your kind of business.', 'Your starting point.', 'Established businesses whose numbers should be as clear as their craft.')}${catCards()}</div></section>`
 + `<section class="section process mint" id="process"><div class="container">${heading('OUR APPROACH', 'One clear first step.', 'One team from there.', '', false)}${steps(STEPS)}</div></section>`
 + consultation() + closing('Ready to see your<br>whole business clearly?');

P['/services'] = () => hero({cls:'client-hero', crumbs:[['Home','/'],['Services']], eyebrow:'FOUR AREAS. ONE TEAM.', title:['Our','Services.'], intro:'You shouldn’t need four different firms to run one business. Pick the area that hurts most; we’ll connect it back to the whole.', link:'Explore the Four Areas', linkHref:'#areas'})
 + `<section class="section clients" id="areas"><div class="container">${heading('FIND YOUR STARTING POINT', 'Start where it hurts.', 'Connect it to the whole.', 'Tax and Cash Fluential are open now. HR and Ops Fluential are on the way.')}${areaCards()}</div></section>`
 + `<section class="section process mint"><div class="container">${heading('ONE PATTERN IN EVERY AREA', 'Whichever you start with,', 'you know what comes next.', '', false)}${steps([['Diagnostic','Where you stand, and what to fix first.'],['Cleanup and setup','Get current, get it right, and set it up to stay right.'],['Monthly','Ongoing work and a regular review of what it means.'],['As needed','Help with one-off items when they come up.'],['Fractional','A part-time CFO, HR leader or COO when you’re ready.']], 'five')}</div></section>`
 + consultation() + closing('Ready to see your<br>whole business clearly?');

AREAS.forEach(a => { P['/' + a.k] = () => hero({cls:'client-hero', crumbs:[['Home','/'],['Services','/services'],[a.n]], eyebrow:a.eyebrow, title:a.title, intro:esc(a.intro), cta:a.live ? 'Book a Diagnostic' : 'Join the List', link:'What’s Included', linkHref:'#focus'})
 + `<section class="client-priorities"><div class="container"><span class="eyebrow">${esc(a.line.toUpperCase())}</span><div>${a.priorities.map(p => `<span>${ic('circle-check', 20)}${esc(p)}</span>`).join('')}</div></div></section>`
 + `<section class="section mint" id="overview"><div class="container editorial"><div><span class="eyebrow">BUILT AROUND BUSINESS OWNERS</span><h2>${esc(a.overviewTitle[0])}<br><em>${esc(a.overviewTitle[1])}</em></h2><div class="client-topic-mark">${ic(a.icon, 40, 1.3)}<span>${a.promise}</span></div></div><div class="editorial-copy">${a.overview.map(p => `<p>${esc(p)}</p>`).join('')}</div></div></section>`
 + `<section class="section client-focus" id="focus"><div class="container">${heading('WHAT’S INCLUDED', 'Pick what you need.', 'Add more when you’re ready.', 'Every area starts with a diagnostic, then the work that fits your business.')}
   <div class="focus-grid">${a.groups.map((g, i) => `<article><span class="focus-number">${String(i + 1).padStart(2, '0')}</span><h3>${esc(g[0])}</h3><p class="focus-sub">${esc(g[1])}</p><ul>${g[2].map(x => `<li>${ic('check', 15)}<span>${esc(x)}</span></li>`).join('')}</ul></article>`).join('')}</div></div></section>`
 + `<section class="section mint"><div class="container editorial"><div><span class="eyebrow">YOUR FIRST STEP</span><h2>Bring what you have.<br><em>We’ll connect the dots.</em></h2><p class="section-subcopy">${esc(a.prepText)}</p>${bookBtn(a.live ? 'Book a Diagnostic' : 'Join the List')}</div>
   <div class="preparation-panel"><div class="preparation-heading">${ic('file-text', 23)}<h3>Helpful to have on hand</h3></div>${a.prep.map(p => `<div class="preparation-item">${ic('check', 17)}<span>${esc(p)}</span></div>`).join('')}<p>For your privacy, don’t enter tax returns, account numbers, Social Security numbers, or access credentials in the website form. We’ll set up a secure way to share documents first.</p></div></div></section>`
 + `<section class="section client-faq" id="questions"><div class="container editorial"><div class="faq-heading"><span class="eyebrow">COMMON QUESTIONS</span><h2>A little more clarity<br><em>before we connect.</em></h2><p class="section-subcopy">Answers to a few questions we hear from business owners. Your facts may change the answer.</p></div>${faqList(a.faqs)}</div></section>`
 + resources(a.sources)
 + `<section class="section related-clients"><div class="container"><div class="section-heading split"><div><span class="eyebrow">THE BIGGER PICTURE</span><h2>More than one part<br><em>of your business?</em></h2></div><a href="/services" class="inline-link">All Services${ic('arrow-right', 18)}</a></div>
   <div class="related-links">${AREAS.filter(x => x.k !== a.k).map(x => `<a href="/${x.k}">${ic(x.icon, 19)}<span>${esc(x.n)}</span>${ic('arrow-up-right', 16)}</a>`).join('')}</div></div></section>`
 + closing(esc(a.closing)); });

let sel = {cat:0, stage:'Established'};
P['/who-we-help'] = () => hero({cls:'client-hero', crumbs:[['Home','/'],['Who We Help']], eyebrow:'YOUR BUSINESS. YOUR STARTING POINT.', title:['Who We','Help.'], intro:'Established Southern California businesses whose numbers should be as clear as their craft. Pick what fits you.', link:'Find Your Starting Point', linkHref:'#picker'})
 + `<section class="section clients" id="picker"><div class="container">${heading('FIND YOUR STARTING POINT', 'Tell us where you are.', 'We’ll show you where to start.', 'Choose your kind of business and where you are right now.')}
   <div class="audience-grid" id="cats">${CATS.map((c, i) => `<button type="button" class="audience-card" data-cat="${i}" aria-pressed="${i === sel.cat}">${ic(c.icon, 29, 1.5)}${ic('arrow-up-right', 19, 2, 'audience-arrow')}<h3>${esc(c.n)}</h3><p>${esc(c.msg)}</p><span class="card-link">Choose this${ic('arrow-right', 14)}</span></button>`).join('')}</div>
   <div class="fg-stages" id="stages"><span class="eyebrow">WHERE YOU ARE RIGHT NOW</span>${Object.keys(STAGES).map(s => `<button type="button" class="fg-chip" data-stage="${esc(s)}" aria-pressed="${s === sel.stage}">${esc(s)}</button>`).join('')}</div>
   <div class="consult-panel" id="result" aria-live="polite"></div></div></section>`
 + `<section class="section mint"><div class="container editorial"><div><span class="eyebrow">THE WHOLE BUSINESS</span><h2>Your business doesn’t live<br><em>in separate boxes.</em></h2></div><div class="editorial-copy"><p class="large-copy">You might run a store with a second location, a team of twelve and a rental property on the side. Your taxes, books, people and operations all affect each other.</p><p>These are starting points, not silos. We look at your whole business to find what matters most for you and what to fix first.</p><a href="/how-it-works" class="inline-link">See how it works${ic('arrow-up-right', 18)}</a></div></div></section>`
 + consultation() + closing('Ready to see your<br>whole business clearly?');

P['/how-it-works'] = () => hero({cls:'client-hero', crumbs:[['Home','/'],['How It Works']], eyebrow:'A CLEAR PATH. ONE TEAM.', title:['How It','Works.'], intro:'It starts with one look at last year’s return and your books. No long commitment to find out where you stand.', link:'Common Questions', linkHref:'#questions'})
 + `<section class="section process" id="process"><div class="container">${heading('OUR APPROACH', 'One clear first step.', 'One team from there.', '', false)}${steps(STEPS)}</div></section>`
 + `<section class="section mint"><div class="container editorial"><div><span class="eyebrow">YOUR DIAGNOSTIC</span><h2>What you’ll see<br><em>in your finding.</em></h2><p class="section-subcopy">A written finding plus a short video walkthrough, in plain language. Then a call to talk it over.</p>${bookBtn()}</div>
   <div class="preparation-panel"><div class="preparation-heading">${ic('file-text', 23)}<h3>Your finding shows you</h3></div>${['Where we think we can save you money','How you compare to businesses like yours','Where you’re not getting the full tax advantage','Where you’re at risk','What to do first, and why'].map(p => `<div class="preparation-item">${ic('check', 17)}<span>${p}</span></div>`).join('')}<p>Send documents only through the secure link we set up with you, never through the website form.</p></div></div></section>`
 + `<section class="section client-faq" id="questions"><div class="container editorial"><div class="faq-heading"><span class="eyebrow">COMMON QUESTIONS</span><h2>A little more clarity<br><em>before we connect.</em></h2><p class="section-subcopy">Answers to a few questions we hear from business owners. Your facts may change the answer.</p></div>${faqList(FAQ)}</div></section>`
 + resources([]) + consultation() + closing('Ready to see your<br>whole business clearly?');

P['/about'] = () => hero({cls:'about-hero', eyebrow:'OUR STORY. YOUR WHOLE BUSINESS.', title:['About Fluential','Group.'], intro:'Founded to walk with entrepreneurs, so no one has to carry their dream alone.', link:'Our Story', linkHref:'#story'})
 + `<section class="section story" id="story"><div class="container editorial"><div><span class="eyebrow">BUILT ON EXPERIENCE</span><h2>We’ve sat in your chair.<br><em>We advise like operators.</em></h2></div><div class="editorial-copy"><p>We’ve owned and run businesses ourselves: retail stores, multiple locations, payroll, landlords and lenders.</p><p>We’ve made decisions on gut feel because the numbers weren’t ready, and we’ve felt a tax bill nobody planned for.</p><p>Fluential Group is the help we wish we’d had: one team that knows your taxes, your books, your people and your operations, explains it in plain language, and stays with you all year, not just in April.</p></div></div></section>`
 + `<section class="section mint"><div class="container"><div class="section-heading"><span class="eyebrow">WHAT WE BELIEVE</span><h2>Principles that guide<br>every recommendation.</h2><p>Plain-spoken advice starts with a clear set of commitments.</p></div><div class="values-grid">${[['Fluency','Know your business as well as you know your craft. We explain; we don’t lecture.'],['The Whole Picture','Tax, books, people and operations affect each other. We watch all of them together.'],['Plan, Don’t Discover','The problems that sink a business can usually be seen coming. We look early and often.'],['Warm, Never Judgmental','Messy books and late filings are common. We meet you where you are and fix it together.']].map((v, i) => `<article><span class="value-number">0${i + 1}</span><h3>${esc(v[0])}</h3><p>${esc(v[1])}</p></article>`).join('')}</div></div></section>`
 + `<section class="section"><div class="container editorial"><div><span class="eyebrow">WHY FLUENTIAL GROUP</span><h2>One team.<br><em>Never alone.</em></h2><p class="section-subcopy">One team for the whole business you’ve built.</p>${bookBtn()}</div><div class="reason-list">${[['Operators, Not Just Accountants','We’ve run stores, staff and payroll ourselves, so our advice starts from how a business really works.'],['One Team, Four Areas','Tax, books and cash flow, people, and operations under one roof, so nothing falls between the cracks.'],['Plain Language, All Year','Clear explanations and a team that stays in touch through the year, not just at filing time.']].map(r => `<article>${ic('circle-check', 24)}<div><h3>${esc(r[0])}</h3><p>${esc(r[1])}</p></div></article>`).join('')}</div></div></section>`
 + closing('Ready to start the conversation?');

P['/book'] = () => hero({cls:'client-hero', crumbs:[['Home','/'],['Book a Diagnostic']], eyebrow:'YOUR FIRST STEP', title:['Book a','Diagnostic.'], intro:'Send us last year’s return and your books. We’ll show you where you can save, where you’re at risk, and what to do first.', cta:'Start Below', link:'How It Works', linkHref:'/how-it-works'})
 + consultation('Know where you stand.', 'Then decide what’s next.', true)
 + `<section class="section client-faq" id="questions"><div class="container editorial"><div class="faq-heading"><span class="eyebrow">COMMON QUESTIONS</span><h2>A little more clarity<br><em>before we connect.</em></h2></div>${faqList(FAQ)}</div></section>`
 + closing('Ready to see your<br>whole business clearly?');

const TITLES = {'/':'Client Advisory for Business Owners','/services':'Services','/who-we-help':'Who We Help','/how-it-works':'How It Works','/about':'About','/book':'Book a Diagnostic'};

/* ---------- chrome ---------- */
const header = path => `<header class="header" id="hdr"><div class="container header-inner"><a aria-label="Fluential Group home" href="/">${brand()}</a>
 <nav class="nav" id="nav" aria-label="Main navigation">
  <a href="/" class="${path === '/' ? 'active' : ''}">Home</a><a href="/how-it-works" class="${path === '/how-it-works' ? 'active' : ''}">How It Works</a><a href="/about" class="${path === '/about' ? 'active' : ''}">About</a><a href="/who-we-help" class="${path === '/who-we-help' ? 'active' : ''}">Who We Help</a>
  <details class="client-dropdown ${path === '/services' || AREAS.some(a => '/' + a.k === path) ? 'active' : ''}"><summary>Services ${ic('chevron-down', 13)}</summary><div class="client-dropdown-panel"><a href="/services" class="dropdown-overview">Explore all services ${ic('arrow-right', 13)}</a>${AREAS.map(a => `<a href="/${a.k}" class="${path === '/' + a.k ? 'selected' : ''}">${ic(a.icon, 18)}<span>${esc(a.n)}</span>${ic('arrow-up-right', 13)}</a>`).join('')}</div></details>
  <button class="button nav-cta" data-book>Book a Diagnostic${ic('arrow-up-right', 15)}</button></nav>
 <button class="menu-toggle" id="menu" aria-label="Open menu" aria-expanded="false">${ic('menu', 24)}</button></div></header>`;
const footer = () => `<footer><div class="container footer-grid"><div><a href="/">${brand()}</a><p>Fluent in your whole business.<br>Never alone in it.</p></div>
 <div><h4>EXPLORE</h4><a href="/">Home</a><a href="/about">About Us</a><a href="/how-it-works">How It Works</a><a href="/who-we-help">Who We Help</a></div>
 <div><h4>SERVICES</h4>${AREAS.map(a => `<a href="/${a.k}">${esc(a.n)}</a>`).join('')}</div>
 <div><h4>GET IN TOUCH</h4><span>${PHONE}</span><span>${EMAIL}</span><span>Serving Southern California</span></div></div>
 <div class="container footer-bottom"><span>© 2026 Fluential Group. Mock site.</span><span>Tax · Cash · HR · Ops</span></div></footer>`;

const root = document.getElementById('root');
const norm = p => { p = p.replace(/\/+$/, '') || '/'; return P[p] ? p : '/'; };
function render(scrollHash) {
 const path = norm(location.pathname);
 root.innerHTML = header(path) + `<main>${P[path]()}</main>` + footer();
 const a = AREAS.find(x => '/' + x.k === path);
 document.title = (a ? a.n : TITLES[path]) + ' | Fluential Group';
 if (path === '/who-we-help') wireWho();
 root.querySelectorAll('form[data-form]').forEach(wireForm);
 const h = location.hash.slice(1);
 if (path === '/who-we-help' && CATS.some(c => c.k === h)) { sel.cat = CATS.findIndex(c => c.k === h); wireWho(); document.getElementById('picker').scrollIntoView(); }
 else if (h && document.getElementById(h)) document.getElementById(h).scrollIntoView();
 else if (path === '/book') document.getElementById('contact').scrollIntoView();
 else if (scrollHash !== false) window.scrollTo(0, 0);
}
function wireWho() {
 const cats = document.getElementById('cats'), st = document.getElementById('stages'), res = document.getElementById('result');
 cats.querySelectorAll('[data-cat]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.cat === sel.cat));
 st.querySelectorAll('[data-stage]').forEach(b => b.setAttribute('aria-pressed', b.dataset.stage === sel.stage));
 const c = CATS[sel.cat], s = STAGES[sel.stage], a = area(s[1]);
 res.innerHTML = `<div class="fg-result"><div><span class="eyebrow">${esc(c.n.toUpperCase())} · ${esc(sel.stage.toUpperCase())}</span><h3>${esc(c.msg)}</h3>${bookBtn()}</div>
  <dl><dt>WHERE YOU ARE</dt><dd>${esc(s[0])}</dd><dt>WHY ONE TEAM</dt><dd>Your bookkeeper, tax preparer and payroll company each see one piece. Get one team that sees the whole business.</dd><dt>WHERE TO START</dt><dd>A fresh look at last year’s return and books shows where money is slipping away and what to fix first. Most owners in your spot start with <a href="/${a.k}" class="inline-link" style="margin:0;padding-bottom:2px">${esc(a.n)}</a>.</dd></dl></div>`;
 if (!cats.dataset.wired) {
  cats.dataset.wired = 1;
  cats.addEventListener('click', e => { const b = e.target.closest('[data-cat]'); if (!b) return; sel.cat = +b.dataset.cat; wireWho(); });
  st.addEventListener('click', e => { const b = e.target.closest('[data-stage]'); if (!b) return; sel.stage = b.dataset.stage; wireWho(); });
 }
}
let draft = {}; try { draft = JSON.parse(localStorage.getItem('fg-draft') || '{}'); } catch (e) {}
function wireForm(f) {
 ['nm','bz','em','ph','ct','rv','sw','ms'].forEach(n => { const el = f.elements[n]; if (draft[n]) el.value = draft[n]; el.addEventListener('input', () => { draft[n] = el.value; try { localStorage.setItem('fg-draft', JSON.stringify(draft)); } catch (e) {} }); });
 f.addEventListener('submit', e => {
  e.preventDefault(); const v = n => f.elements[n].value.trim(); let ok = true;
  const req = {nm:'Please add your name.', bz:'Please add your business name.', ct:'Please choose one.', rv:'Please choose one.'};
  const setErr = (n, m) => { const s = f.elements[n].parentElement.querySelector('.fg-err'); if (s) s.textContent = m; };
  for (const n in req) { const bad = !v(n); setErr(n, bad ? req[n] : ''); if (bad) ok = false; }
  const em = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v('em')); setErr('em', em ? '' : 'Please add a valid email address.'); if (!em) ok = false;
  if (!ok) { [...f.querySelectorAll('.fg-err')].find(x => x.textContent)?.parentElement.querySelector('input,select')?.focus(); return; }
  const hurt = [...f.querySelectorAll('[name=hurt]:checked')].map(x => x.value);
  draft = {}; try { localStorage.removeItem('fg-draft'); } catch (e) {}
  const li = t => `<li>${ic('check', 15)}<span>${esc(t)}</span></li>`;
  f.outerHTML = `<div class="fg-done" role="status">${ic('circle-check', 48)}<h3>Preview complete.</h3><p>Thanks, ${esc(v('nm').split(' ')[0])}. This is a design sample, so nothing was sent. On the live site, here’s what would happen next for ${esc(v('bz'))}:</p><ul>${li('We reply to ' + v('em') + ' within one business day')}${li('You get a secure link for last year’s return and your books')}${li('We record your walkthrough' + (hurt.length ? ', with a close look at ' + hurt.join(', ').toLowerCase() : ''))}${li('We set up a call to talk it over')}</ul></div>`;
 });
}
function openModal() {
 const m = document.createElement('div'); m.className = 'modal-backdrop';
 m.innerHTML = `<dialog open class="modal" aria-modal="true" aria-labelledby="modal-title"><button class="modal-close" aria-label="Close diagnostic preview">${ic('x', 24)}</button><span class="eyebrow">DESIGN PREVIEW · NOT LIVE</span><h2 id="modal-title">Book a diagnostic.</h2><p class="modal-desc">Tell us a little about your business. Nothing is sent or saved.</p>${form('modal')}</dialog>`;
 document.body.appendChild(m); const prev = document.body.style.overflow; document.body.style.overflow = 'hidden';
 const close = () => { m.remove(); document.body.style.overflow = prev; document.removeEventListener('keydown', key); };
 const key = e => { if (e.key === 'Escape') close(); };
 document.addEventListener('keydown', key);
 m.addEventListener('click', e => { if (e.target === m || e.target.closest('.modal-close')) close(); });
 wireForm(m.querySelector('form')); m.querySelector('.modal-close').focus();
}
document.addEventListener('click', e => {
 if (e.target.closest('[data-book]')) { e.preventDefault(); openModal(); return; }
 if (e.target.closest('[data-motion]')) { motion = !motion; document.querySelectorAll('.hero-motion').forEach(i => i.src = `/graphics/${motion ? 'financial-motion' : 'financial-still'}.svg`); const b = e.target.closest('[data-motion]'); b.innerHTML = `${ic(motion ? 'pause' : 'play', 12)} ${motion ? 'Pause' : 'Play'} animation`; b.setAttribute('aria-label', (motion ? 'Pause' : 'Play') + ' hero animation'); return; }
 if (e.target.closest('#menu')) { const n = document.getElementById('nav'), b = document.getElementById('menu'); const o = n.classList.toggle('open'); b.setAttribute('aria-expanded', o); b.innerHTML = ic(o ? 'x' : 'menu', 24); return; }
 const a = e.target.closest('a[href]'); if (!a) return;
 const href = a.getAttribute('href');
 if (href.startsWith('#')) { const t = document.getElementById(href.slice(1)); if (t) { e.preventDefault(); t.scrollIntoView({behavior:'smooth'}); } return; }
 if (!href.startsWith('/') || a.target === '_blank' || e.metaKey || e.ctrlKey) return;
 e.preventDefault(); history.pushState(null, '', href); render();
});
document.addEventListener('toggle', e => { if (e.target.matches?.('details.client-dropdown') && e.target.open) {} }, true);
addEventListener('popstate', () => render(false));
addEventListener('scroll', () => document.getElementById('hdr')?.classList.toggle('scrolled', scrollY > 40), {passive:true});
if (matchMedia('(prefers-reduced-motion: reduce)').matches) motion = false;
render();
}
