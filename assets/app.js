{
const ICONS = {"chevron-down": "<path d=\"m6 9 6 6 6-6\"></path>", "arrow-up-right": "<path d=\"M7 7h10v10\"></path><path d=\"M7 17 17 7\"></path>", "building2": "<path d=\"M10 12h4\"></path><path d=\"M10 8h4\"></path><path d=\"M14 21v-3a2 2 0 0 0-4 0v3\"></path><path d=\"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2\"></path><path d=\"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16\"></path>", "arrow-right": "<path d=\"M5 12h14\"></path><path d=\"m12 5 7 7-7 7\"></path>", "heart-handshake": "<path d=\"M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052 2.12 2.12 0 0 0-.004-3 2.124 2.124 0 1 0 3-3 2.124 2.124 0 0 0 3.004 0 2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0 2 2 0 0 1 0-2.828l2.823-2.762\"></path>", "bitcoin": "<path d=\"M11.767 19.089c4.924.868 6.14-6.025 1.216-6.894m-1.216 6.894L5.86 18.047m5.908 1.042-.347 1.97m1.563-8.864c4.924.869 6.14-6.025 1.215-6.893m-1.215 6.893-3.94-.694m5.155-6.2L8.29 4.26m5.908 1.042.348-1.97M7.48 20.364l3.126-17.727\"></path>", "shopping-bag": "<path d=\"M16 10a4 4 0 0 1-8 0\"></path><path d=\"M3.103 6.034h17.794\"></path><path d=\"M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z\"></path>", "sprout": "<path d=\"M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3\"></path><path d=\"M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4\"></path><path d=\"M5 21h14\"></path>", "hard-hat": "<path d=\"M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5\"></path><path d=\"M14 6a6 6 0 0 1 6 6v3\"></path><path d=\"M4 15v-3a6 6 0 0 1 6-6\"></path><rect x=\"2\" y=\"15\" width=\"20\" height=\"4\" rx=\"1\"></rect>", "menu": "<path d=\"M4 5h16\"></path><path d=\"M4 12h16\"></path><path d=\"M4 19h16\"></path>", "check": "<path d=\"M20 6 9 17l-5-5\"></path>", "pause": "<rect x=\"14\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\"></rect><rect x=\"5\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\"></rect>", "compass": "<circle cx=\"12\" cy=\"12\" r=\"10\"></circle><path d=\"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z\"></path>", "trending-up": "<path d=\"M16 7h6v6\"></path><path d=\"m22 7-8.5 8.5-5-5L2 17\"></path>", "shield-check": "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"></path><path d=\"m9 12 2 2 4-4\"></path>", "network": "<rect x=\"16\" y=\"16\" width=\"6\" height=\"6\" rx=\"1\"></rect><rect x=\"2\" y=\"16\" width=\"6\" height=\"6\" rx=\"1\"></rect><rect x=\"9\" y=\"2\" width=\"6\" height=\"6\" rx=\"1\"></rect><path d=\"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3\"></path><path d=\"M12 12V8\"></path>", "phone": "<path d=\"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384\"></path>", "mail": "<path d=\"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7\"></path><rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\"></rect>", "circle-check": "<circle cx=\"12\" cy=\"12\" r=\"10\"></circle><path d=\"m9 12 2 2 4-4\"></path>", "file-text": "<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\"></path><path d=\"M14 2v5a1 1 0 0 0 1 1h5\"></path><path d=\"M10 9H8\"></path><path d=\"M16 13H8\"></path><path d=\"M16 17H8\"></path>", "x": "<path d=\"M18 6 6 18\"></path><path d=\"m6 6 12 12\"></path>", "store": "<path d=\"m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7\"></path><path d=\"M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8\"></path><path d=\"M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4\"></path><path d=\"M2 7h20\"></path><path d=\"M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7\"></path>", "utensils": "<path d=\"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2\"></path><path d=\"M7 2v20\"></path><path d=\"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7\"></path>", "briefcase": "<path d=\"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16\"></path><rect width=\"20\" height=\"14\" x=\"2\" y=\"6\" rx=\"2\"></rect>", "users": "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"></path><circle cx=\"9\" cy=\"7\" r=\"4\"></circle><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"></path><path d=\"M16 3.13a4 4 0 0 1 0 7.75\"></path>", "play": "<polygon points=\"6 3 20 12 6 21 6 3\"></polygon>", "arrow-down": "<path d=\"M12 5v14\"></path><path d=\"m19 12-7 7-7-7\"></path>"};
const ic = (n, s = 18, sw = 2, cls = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-${n}${cls ? ' ' + cls : ''}" aria-hidden="true">${ICONS[n]}</svg>`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- content ---------- */
const BOOKING_URL = '/book-a-call'; /* mock booking page; replace with the real booking link when it exists */
const LINKEDIN_URL = '#linkedin-link-coming-soon'; /* PLACEHOLDER: replace with the Fluential Group LinkedIn page link */
const PHONE = '(818) 555-0142', EMAIL = 'hello@fluentialgroup.com';
const AREAS = [
 {k:'books-and-tax', n:'Books & Tax', icon:'file-text', live:true, line:'Bookkeeping, cash flow and tax', short:'Clean books, clear cash flow and taxes planned through the year.',
  card:'Know your numbers and understand your taxes. Clean books every month, cash flow you can see, and tax planning through the year.',
  eyebrow:'YOUR NUMBERS AND YOUR TAXES. CLEAR AND PLANNED.', title:['Books','& Tax.'],
  intro:'Most owners get their numbers from a bookkeeper and their taxes from a preparer, and nobody connects the two. We keep your books right every month, show you what they mean, and plan your taxes before the year ends.',
  priorities:['Books closed every month','Cash flow you can see','Taxes planned, not discovered'],
  overviewTitle:['Your bookkeeper records what happened.','We tell you what it means and what to do next.'], promise:'Know your numbers.<br>Understand your taxes.',
  overview:['Sales can be strong while cash stays tight, and a tax bill can show up that nobody planned for. When the books and the return live in separate boxes, the problems stay hidden until they’re expensive.','We start with last year’s return and your books together. From there, we get the books current and right, keep them that way every month, and plan your taxes through the year, so every decision is made with numbers you trust.'],
  groups:[['Cleanup and setup','One time. Get current and get it right.',['Catch up unrecorded transactions','Reconcile every bank, card and loan account','Connect bank feeds and your point-of-sale']],['Monthly bookkeeping','Every month. Books that stay right.',['Transactions coded and reconciled','Books closed by the 15th','Monthly P&L and balance sheet']],['Cash flow and insight','Every month. Know what to do next.',['An annual budget','Cash flow and budget versus actual','A monthly review call']],['Tax returns','Once a year. Done right and explained.',['Business returns for every entity type','Owners’ personal returns','California returns']],['Tax planning','Through the year. Keep more of what you earn.',['Planning meetings through the year','Quarterly estimated payments','Owner pay and entity setup reviewed']],['CFO support','When you’re ready for more.',['Forecasting and a 13-week cash forecast','A dashboard of your key numbers','Pricing and big-decision analysis']]],
  prepText:'A useful first look starts with last year’s return, your books and the decisions ahead of you.',
  prep:['Last year’s business and personal tax returns','Access to your books, or a P&L and balance sheet','Bank, card and loan statements','Any IRS or California notices'],
  faqs:[['Do I need to switch preparers?','No. Many owners start with a diagnostic while keeping their current preparer, then decide what they want from there.'],['How far behind is too far?','There’s no too far. We catch up as many months as needed, oldest first, until the books are current and reconciled.'],['What are the “two or three numbers”?','It depends on your business: sales per labor hour for a coffee shop, gross margin and inventory turns for a store, food and labor cost for a restaurant.'],['Will you explain my return to me?','Yes. Every return is reviewed with you in plain language, so you understand what you’re signing and what to plan for next year.']],
  sources:[['IRS: Tax guide for small business','https://www.irs.gov/publications/p334'],['IRS: Starting a business and keeping records','https://www.irs.gov/publications/p583']],
  closing:'Make your next decision with numbers you trust.'},
 {k:'strategy', n:'Strategy', icon:'compass', live:true, line:'Vision, priorities and rhythm', short:'A clear vision, the right priorities and a business that runs without you.',
  card:'A business that runs without you in the building: vision, priorities, the right numbers and a weekly rhythm.',
  eyebrow:'YOUR VISION. YOUR PLAN. A WEEKLY RHYTHM.', title:['Strategy','& Execution.'],
  intro:'Vision, priorities, the right numbers and a weekly rhythm, so your team knows what matters and you stop being the bottleneck.',
  priorities:['A clear vision','Priorities each quarter','A weekly rhythm'],
  overviewTitle:['Most owners are the system.','We help you build one.'], promise:'A business that runs<br>without you in the building.',
  overview:['Every question, every decision and every problem lands on your desk. There’s no rhythm, so the urgent always beats the important, and working harder doesn’t change the result.','We start with where your vision, strategy and execution stand today. Then we help you set the vision, choose the few priorities that matter each quarter, and build the weekly rhythm that carries them out.'],
  groups:[['Vision and flywheel','Where you’re going, and the cycle that builds momentum to get there.'],['Quarterly priorities','Three or four priorities each quarter, each with an owner.'],['Key numbers','A scorecard of the few numbers that tell you how the week went.'],['Weekly rhythm','A weekly meeting that keeps the team on what matters.'],['Process and systems','Fix the processes that keep breaking, and the vendors and systems behind them.'],['Fractional COO','Operations leadership without the full-time hire, when you’re ready.']],
  prepText:'A useful first look starts with your numbers and an honest picture of who owns what today.',
  prep:['Your last 12 months of books','Your point-of-sale or sales reports','A list of your team and who owns what','The decisions that always land on your desk'],
  faqs:[['Is this the same as business coaching?','It’s coaching built on your numbers. We start from your books and your operations, so the plan fits how your business really runs.'],['How long does it take?','Most owners spend the first few months on vision and priorities, then build the weekly rhythm. Strategy Coaching is an ongoing engagement.'],['Do you do the work, or do I?','You run your business; we keep you on track. When you want something built, like a dashboard or a process, we can build it as an add-on.'],['Why start with the numbers?','Clean books show where the business really is. Strategy built on guesses tends to fix the wrong things first.']],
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
const STAGES = {Startup:['Set it up right from day one, so you build on solid ground instead of guessing.','Books','books-and-tax'],'Getting going':['Cash is tight and the books are falling behind. You don’t have to figure it out alone.','Books','books-and-tax'],Established:['You’ve spent years building this business. You shouldn’t still be the only one holding it together.','Books + Tax','books-and-tax'],Stalled:['Working harder for the same result? The reason is usually already in the numbers.','Strategy Coaching','strategy'],Growing:['A second location, more staff, more cash going out. Grow with numbers you can trust.','CFO','books-and-tax']};
const FIN = {bands:['Up to $25K','$25–50K','$50–100K','Over $100K'], label:'Your monthly expenses',
 cards:[{n:'Diagnostic',sub:'Where you stand, and what to fix first.',price:['$199–249','$199–249','$199–249','$199–249'],per:'one time',items:['Review of last year’s return and books','A written finding','A video walkthrough','Credited toward your first month']},
  {n:'Books',sub:'Books that stay right, every month.',price:['$400','$550','$750',null],per:'/month',items:['Bookkeeping and reconciliations','Books closed by the 15th','Monthly P&L and balance sheet']},
  {n:'Books + Tax',pop:true,sub:'Your numbers and your taxes, connected.',price:['$750','$950','$1,250',null],per:'/month',items:['Everything in Books','Budget, cash flow and budget vs. actual','30-minute monthly review call','Business tax return','Tax planning twice a year, with quarterly estimates']},
  {n:'CFO',sub:'Financial leadership without the full-time hire.',price:['$1,250','$1,500','$1,850',null],per:'/month',items:['Everything in Books + Tax','60-minute monthly CFO meeting','Quarterly tax planning','Forecasting, budgeting and a 13-week cash forecast','Dashboard and key numbers','Pricing and big-decision analysis']}]};
const STRAT = {bands:['Startup / Getting going','Established / Stalled','Growing'], label:'Your phase',
 cards:[{n:'Vision, Strategy & Execution Diagnostic',sub:'Where your vision, strategy and execution stand.',price:['$199','$199','$199'],per:'one time',items:['An assessment of your vision, strategy and execution','Clear next steps and a plan','Credited toward your first month']},
  {n:'Strategy Coaching',pop:true,sub:'You run it. We keep you on track.',price:['$299','$399','$499'],per:'/month',items:['Your vision and flywheel','Quarterly priorities, key numbers and who owns what','Weekly meeting rhythm and scorecard','1-hour call every other week','Operations dashboard available as an add-on']},
  {n:'Fractional COO',sub:'Operations leadership, week in and week out.',price:['$1,000','$1,250','$1,500'],per:'/month',items:['Everything in Strategy Coaching','Weekly call with the owner','Operations dashboard','Runs the operating rhythm and holds the team accountable','Process improvement, vendors and systems']}]};
const ADDONS = [['Payroll and HR','Payroll, an HR compliance check, and an employee handbook and policies.'],['Sales tax filing','Returns filed on time, from numbers that match your books.'],['1099s','Year-end 1099s, with W-9s collected from your vendors.'],['Back office','Bill pay, invoicing and collections handled for you.'],['Cleanup','Catch up books that have fallen behind, one month at a time.'],['Tax returns only','A business or personal return without a monthly package.'],['IRS and FTB notices','Notices answered and tax problems resolved.'],['Build work','An operations dashboard, written procedures, a software audit, a one-process fix or a weekly meeting setup.']];
let band = {fin:0, strat:1};
const STEPS = [['Discovery call','A free 15–20 minute discovery call to talk about your business and whether we can help. No cost, no commitment.'],['Diagnostic','If it fits, we review last year’s return and your books and walk you through what we found.'],['Get it right','We clean up what needs it and set things up so they stay right.'],['Stay fluent','Monthly books, planning through the year, and one team watching the whole picture.']];
const FAQ = [['Do I need to send anything before the call?','No. The call is just a conversation. If a diagnostic makes sense, we’ll ask for last year’s return and your books afterward, through a secure link.'],['I already have an accountant. Is that a problem?','Not at all. Many owners come to us because their preparer files and then disappears until next year. The diagnostic shows what you’re getting today and what you could be getting.'],['My books are a mess. Should I clean them up first?','No. That’s what the diagnostic is for. We’ll tell you how far behind they are and what it takes to get them right.'],['Do you work in person?','Most work happens remotely. We serve Los Angeles, Ventura, Orange and Riverside counties, and can meet in person in some areas.'],['Do I have to sign up for anything after the call?','No. If a diagnostic makes sense, we’ll explain it on the call and you decide. If you do sign up for a package later, the diagnostic fee is credited toward your first month.']];
const DISCLAIMER = 'General educational information, not individualized tax, legal, or financial advice. Tax laws change, and federal and state rules may differ. No specific savings or outcome is guaranteed.';
const area = k => AREAS.find(a => a.k === k);

/* ---------- shared pieces ---------- */
const brand = () => `<span class="brand"><span class="brand-mark">F<span></span></span><span class="brand-name">Fluential<small>GROUP</small></span></span>`;
const bookBtn = (text = 'Book a Discovery Call', white = false, cls = '') => `<a class="button ${white ? 'button-white' : ''} ${cls}" href="${BOOKING_URL}">${esc(text)}${ic('arrow-up-right', 18)}</a>`;
let motion = true;
const hero = o => `<section class="hero ${o.cls || ''}"><img class="hero-motion" alt="" aria-hidden="true" src="/graphics/${motion ? 'financial-motion' : 'financial-still'}.svg"><div class="hero-glow"></div>
 <div class="container hero-inner"><div class="hero-copy">
  ${o.crumbs ? `<nav class="client-breadcrumb" aria-label="Breadcrumb">${o.crumbs.map((c, i) => i < o.crumbs.length - 1 ? `<a href="${c[1]}">${esc(c[0])}</a><span>/</span>` : `<span aria-current="page">${esc(c[0])}</span>`).join('')}</nav>` : ''}
  <div class="hero-eyebrow"><span></span>${esc(o.eyebrow)}</div>
  <h1>${esc(o.title[0])}<span>${esc(o.title[1])}</span></h1>
  <p class="hero-intro">${o.intro}</p>
  ${o.pillars ? `<div class="hero-pillars">${o.pillars.map(p => `<span>${ic('check', 15)}${esc(p)}</span>`).join('')}</div>` : ''}
  <div class="hero-actions">${o.cta2 ? `<a class="button button-white" href="${o.cta2[1]}">${esc(o.cta2[0])}${ic('arrow-right', 18)}</a>` : bookBtn(o.cta || 'Book a Discovery Call', true)}<a class="text-button" href="${o.linkHref}">${esc(o.link)}${ic('arrow-right', 18)}</a></div>
 </div><div class="hero-side-label"><span>YOUR BUSINESS.</span><span>ONE TEAM.</span><span>THE WHOLE PICTURE.</span></div></div>
 <div class="hero-bottom container"><span>FLUENT IN YOUR WHOLE BUSINESS</span><button class="motion-button" data-motion aria-label="${motion ? 'Pause' : 'Play'} hero animation">${ic(motion ? 'pause' : 'play', 12)} ${motion ? 'Pause' : 'Play'} animation</button></div></section>`;
const heading = (eyebrow, a, b, p, split = true, extra = '') => `<div class="section-heading ${split ? 'split' : ''}"><div><span class="eyebrow">${esc(eyebrow)}</span><h2>${esc(a)}<br><em>${esc(b)}</em></h2></div>${p ? `<p>${esc(p)}</p>` : ''}${extra}</div>`;
const areaCards = (exclude) => `<div class="audience-grid two">${AREAS.filter(a => a.k !== exclude).map(a => `<a href="/${a.k}" class="audience-card">${ic(a.icon, 29, 1.5)}${ic('arrow-up-right', 19, 2, 'audience-arrow')}<h3>${esc(a.n)}${a.live ? '' : '<span class="soon">COMING SOON</span>'}</h3><p>${esc(a.card)}</p><span class="card-link">Explore ${esc(a.n)}${ic('arrow-right', 14)}</span></a>`).join('')}</div>`;
const catCards = () => `<div class="audience-grid">${CATS.map(c => `<a href="/who-we-help#${c.k}" class="audience-card">${ic(c.icon, 29, 1.5)}${ic('arrow-up-right', 19, 2, 'audience-arrow')}<h3>${esc(c.n)}</h3><p>${esc(c.msg)}</p><span class="card-link">Find your starting point${ic('arrow-right', 14)}</span></a>`).join('')}</div>`;
const steps = (list, cls = 'four') => `<div class="steps ${cls}">${list.map((s, i) => `<article><span>${String(i + 1).padStart(2, '0')}</span><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></article>`).join('')}</div>`;
const faqList = list => `<div class="faq-list">${list.map((f, i) => `<details><summary><span class="faq-number">${String(i + 1).padStart(2, '0')}</span><span>${esc(f[0])}</span>${ic('chevron-down', 18)}</summary><p>${esc(f[1])}</p></details>`).join('')}</div>`;
const resources = src => `<section class="client-resources"><div class="container"><div><span class="eyebrow">${src.length ? 'FURTHER READING' : 'PLEASE NOTE'}</span>${src.length ? `<div class="resource-links">${src.map(s => `<a href="${s[1]}" target="_blank" rel="noopener noreferrer">${esc(s[0])}${ic('arrow-up-right', 14)}</a>`).join('')}</div>` : ''}</div><p>${DISCLAIMER}</p></div></section>`;
const consultation = (h1 = 'A clearer business starts', h2 = 'with a conversation.') => `<section class="section consultation" id="contact"><div class="container editorial"><div>
  <span class="eyebrow">LET’S TALK ABOUT YOUR BUSINESS</span><h2>${esc(h1)}<br><em>${esc(h2)}</em></h2>
  <p class="section-subcopy">Book a free 15–20 minute discovery call. We’ll listen, answer your questions, and tell you honestly whether we can help.</p>
  <div class="contact-line">${ic('phone', 18)}<span>${PHONE}</span></div><div class="contact-line">${ic('mail', 18)}<span>${EMAIL}</span></div>
  <small class="preview-note">Sample only. Contact details are shown for layout review.</small></div>
 <div class="consult-panel"><span class="eyebrow">YOUR FIRST STEP</span><h3>Book a discovery call</h3><p>15–20 minutes, by phone or video. Pick a time that works for you.</p>
  <div class="consult-feature">${ic('circle-check', 19)}Tell us what’s going on in your business</div><div class="consult-feature">${ic('circle-check', 19)}Ask anything about how we work</div><div class="consult-feature">${ic('circle-check', 19)}If it fits, we’ll explain the diagnostic</div>
  ${bookBtn('Book a Discovery Call')}<small>No cost and no commitment</small></div></div></section>`;
const closing = (h, sub = 'Start with a free 15–20 minute discovery call about your business.') => `<section class="closing"><img alt="" src="/graphics/financial-still.svg"><div class="container closing-inner"><div><span class="eyebrow">CLARITY TODAY. CONFIDENCE TOMORROW.</span><h2>${h}</h2><p>${esc(sub)}</p></div>${bookBtn('Book a Discovery Call', true)}</div></section>`;

/* ---------- pages ---------- */
const P = {};
P['/'] = () => hero({eyebrow:'CLIENT ADVISORY FOR BUSINESS OWNERS', title:['Fluent in your','whole business.'], intro:'You started with a dream. You shouldn’t have to carry it alone. We help you get <strong>confident in your numbers and clear on your next move</strong>, so you’re free to focus on what you love.', pillars:['Books','Tax','Cash flow','Strategy'], cta2:['See Packages and Pricing','/pricing'], link:'About Us', linkHref:'/about'})
 + `<section class="pillar-section" id="areas"><div class="container"><div class="pillars-heading"><span class="eyebrow">WHAT IT’S LIKE TO WORK WITH US</span><span>One team that sees the whole picture</span></div>
   <div class="pillar-grid fg-core">${[['Not alone in it','users','You started with a dream. You shouldn’t have to carry it alone.'],['Fluent in your numbers','file-text','Know your business as well as you know your craft.'],['One team, whole business','network','Your business doesn’t live in separate boxes. Your advisor shouldn’t either.'],['See problems coming','shield-check','Most problems that sink a business can be seen coming, if someone’s watching.'],['Clear on your next move','compass','Decisions made with numbers you trust, not gut feel.'],['Free to focus on what you love','heart-handshake','We keep the numbers in order so you can get back to the work you love.'],['We’ve been there','store','We’ve owned and run businesses ourselves, and we know the pressure owners carry.']].map(p => `<article>${ic(p[1], 27, 1.5)}<h3>${p[0]}</h3><p>${p[2]}</p></article>`).join('')}</div></div></section>`
 + `<section class="section mint mission"><div class="container editorial"><div><span class="eyebrow">OUR WHY</span><h2>Your dream.<br>Your whole business.<br><em>Never carried alone.</em></h2></div>
   <div class="editorial-copy"><p class="large-copy">Your bookkeeper, your tax preparer and your payroll company each see one piece. <strong>Nobody is watching the whole picture,</strong> so the problems that sink a business go unnoticed until they’re expensive.</p><p>Fluential Group is one team that sees all of it: your taxes, your books and cash flow, your strategy and your operations. Start wherever it hurts most. Everything connects back to the whole.</p><a href="/about" class="inline-link">Meet Fluential Group${ic('arrow-up-right', 19)}</a></div></div></section>`
 + `<section class="section clients" id="clients"><div class="container">${heading('WHO WE HELP', 'Your kind of business.', 'Your starting point.', 'Established businesses whose numbers should be as clear as their craft.')}${catCards()}</div></section>`
 + `<section class="section process mint" id="process"><div class="container">${heading('OUR APPROACH', 'One clear first step.', 'One team from there.', '', false)}${steps(STEPS)}</div></section>`
 + consultation() + closing('Ready to see your<br>whole business clearly?');

P['/services'] = () => hero({cls:'client-hero', crumbs:[['Home','/'],['Services']], eyebrow:'ONE TEAM. THE WHOLE PICTURE.', title:['Our','Services.'], intro:'You shouldn’t need four different firms to run one business. Pick the area that hurts most; we’ll connect it back to the whole.', link:'See Pricing', linkHref:'/pricing'})
 + `<section class="section clients" id="areas"><div class="container">${heading('FIND YOUR STARTING POINT', 'Start where it hurts.', 'Connect it to the whole.', 'Two ways to work together, with add-ons when you need them.')}${areaCards()}<div style="margin-top:34px"><a href="/pricing" class="inline-link">See packages and pricing${ic('arrow-right', 18)}</a></div></div></section>`
 + `<section class="section process mint"><div class="container">${heading('ONE PATTERN IN EVERY AREA', 'Whichever you start with,', 'you know what comes next.', '', false)}${steps([['Diagnostic','Where you stand, and what to fix first.'],['Cleanup and setup','Get current, get it right, and set it up to stay right.'],['Monthly','Ongoing work and a regular review of what it means.'],['As needed','Help with one-off items when they come up.'],['Fractional','A part-time CFO or COO when you’re ready.']], 'five')}</div></section>`
 + consultation() + closing('Ready to see your<br>whole business clearly?');

AREAS.forEach(a => { P['/' + a.k] = () => hero({cls:'client-hero', crumbs:[['Home','/'],['Services','/services'],[a.n]], eyebrow:a.eyebrow, title:a.title, intro:esc(a.intro), link:'See Pricing', linkHref:'/pricing'})
 + `<section class="client-priorities"><div class="container"><span class="eyebrow">${esc(a.line.toUpperCase())}</span><div>${a.priorities.map(p => `<span>${ic('circle-check', 20)}${esc(p)}</span>`).join('')}</div></div></section>`
 + `<section class="section mint" id="overview"><div class="container editorial"><div><span class="eyebrow">BUILT AROUND BUSINESS OWNERS</span><h2>${esc(a.overviewTitle[0])}<br><em>${esc(a.overviewTitle[1])}</em></h2><div class="client-topic-mark">${ic(a.icon, 40, 1.3)}<span>${a.promise}</span></div></div><div class="editorial-copy">${a.overview.map(p => `<p>${esc(p)}</p>`).join('')}</div></div></section>`
 + `<section class="section client-focus" id="focus"><div class="container">${heading('WHAT’S INCLUDED', 'Pick what you need.', 'Add more when you’re ready.', 'Everything starts with a discovery call, then a diagnostic and the package that fits your business.')}
   <div class="focus-grid">${a.groups.map((g, i) => `<article><span class="focus-number">${String(i + 1).padStart(2, '0')}</span><h3>${esc(g[0])}</h3><p class="focus-sub">${esc(g[1])}</p>${g[2] ? `<ul>${g[2].map(x => `<li>${ic('check', 15)}<span>${esc(x)}</span></li>`).join('')}</ul>` : ''}</article>`).join('')}</div></div></section>`
 + `<section class="section mint"><div class="container editorial"><div><span class="eyebrow">YOUR FIRST STEP</span><h2>Bring what you have.<br><em>We’ll connect the dots.</em></h2><p class="section-subcopy">${esc(a.prepText)}</p>${bookBtn()}</div>
   <div class="preparation-panel"><div class="preparation-heading">${ic('file-text', 23)}<h3>Helpful to have on hand</h3></div>${a.prep.map(p => `<div class="preparation-item">${ic('check', 17)}<span>${esc(p)}</span></div>`).join('')}<p>No need to send anything before the call. If a diagnostic makes sense, we’ll ask for documents personally afterward, through a secure link.</p></div></div></section>`
 + `<section class="section client-faq" id="questions"><div class="container editorial"><div class="faq-heading"><span class="eyebrow">COMMON QUESTIONS</span><h2>A little more clarity<br><em>before we connect.</em></h2><p class="section-subcopy">Answers to a few questions we hear from business owners. Your facts may change the answer.</p></div>${faqList(a.faqs)}</div></section>`
 + resources(a.sources)
 + `<section class="section related-clients"><div class="container"><div class="section-heading split"><div><span class="eyebrow">THE BIGGER PICTURE</span><h2>See the whole<br><em>picture.</em></h2></div><a href="/services" class="inline-link">All Services${ic('arrow-right', 18)}</a></div>
   <div class="related-links">${[...AREAS.filter(x => x.k !== a.k).map(x => [x.n, '/' + x.k, x.icon]), ['Packages and pricing', '/pricing', 'trending-up'], ['Who we help', '/who-we-help', 'network']].map(x => `<a href="${x[1]}">${ic(x[2], 19)}<span>${esc(x[0])}</span>${ic('arrow-up-right', 16)}</a>`).join('')}</div></div></section>`
 + closing(esc(a.closing)); });

let sel = {cat:0, stage:'Established'};
P['/who-we-help'] = () => hero({cls:'client-hero', crumbs:[['Home','/'],['Who We Help']], eyebrow:'YOUR BUSINESS. YOUR STARTING POINT.', title:['Who We','Help.'], intro:'Established Southern California businesses whose numbers should be as clear as their craft. Pick what fits you.', link:'Find Your Starting Point', linkHref:'#picker'})
 + `<section class="section clients" id="picker"><div class="container">${heading('FIND YOUR STARTING POINT', 'Tell us where you are.', 'We’ll show you where to start.', 'Choose your kind of business and where you are right now.')}
   <div class="audience-grid" id="cats">${CATS.map((c, i) => `<button type="button" class="audience-card" data-cat="${i}" aria-pressed="${i === sel.cat}">${ic(c.icon, 29, 1.5)}${ic('arrow-up-right', 19, 2, 'audience-arrow')}<h3>${esc(c.n)}</h3><p>${esc(c.msg)}</p><span class="card-link">See where to start${ic('arrow-down', 14)}</span></button>`).join('')}</div>
   <div class="fg-stages" id="stages"><span class="eyebrow">WHERE YOU ARE RIGHT NOW</span>${Object.keys(STAGES).map(s => `<button type="button" class="fg-chip" data-stage="${esc(s)}" aria-pressed="${s === sel.stage}">${esc(s)}</button>`).join('')}</div>
   <div class="consult-panel" id="result" aria-live="polite"></div></div></section>`
 + `<section class="section mint"><div class="container editorial"><div><span class="eyebrow">THE WHOLE BUSINESS</span><h2>Your business doesn’t live<br><em>in separate boxes.</em></h2></div><div class="editorial-copy"><p class="large-copy">You might run a store with a second location, a team of twelve and a rental property on the side. Your taxes, books, people and operations all affect each other.</p><p>These are starting points, not silos. We look at your whole business to find what matters most for you and what to fix first.</p><a href="/how-it-works" class="inline-link">See how it works${ic('arrow-up-right', 18)}</a></div></div></section>`
 + consultation() + closing('Ready to see your<br>whole business clearly?');

P['/how-it-works'] = () => hero({cls:'client-hero', crumbs:[['Home','/'],['How It Works']], eyebrow:'A CLEAR PATH. ONE TEAM.', title:['How It','Works.'], intro:'It starts with a free 15–20 minute discovery call. No documents, no cost and no commitment to find out whether we can help.', link:'Common Questions', linkHref:'#questions'})
 + `<section class="section process" id="process"><div class="container">${heading('OUR APPROACH', 'One clear first step.', 'One team from there.', '', false)}${steps(STEPS)}</div></section>`
 + `<section class="section mint"><div class="container editorial"><div><span class="eyebrow">YOUR DIAGNOSTIC</span><h2>What you’ll see<br><em>in your finding.</em></h2><p class="section-subcopy">If the diagnostic makes sense, we offer it on the call. You get a written finding plus a short video walkthrough, in plain language.</p>${bookBtn()}</div>
   <div class="preparation-panel"><div class="preparation-heading">${ic('file-text', 23)}<h3>Your finding shows you</h3></div>${['Where we think we can save you money','How you compare to businesses like yours','Where you’re not getting the full tax advantage','Where you’re at risk','What to do first, and why'].map(p => `<div class="preparation-item">${ic('check', 17)}<span>${p}</span></div>`).join('')}<p>We ask for documents personally after the call, through a secure link we set up with you.</p></div></div></section>`
 + `<section class="section client-faq" id="questions"><div class="container editorial"><div class="faq-heading"><span class="eyebrow">COMMON QUESTIONS</span><h2>A little more clarity<br><em>before we connect.</em></h2><p class="section-subcopy">Answers to a few questions we hear from business owners. Your facts may change the answer.</p></div>${faqList(FAQ)}</div></section>`
 + resources([]) + consultation() + closing('Ready to see your<br>whole business clearly?');

P['/about'] = () => hero({cls:'about-hero', eyebrow:'WHO WE ARE', title:['About Fluential','Group.'], intro:'A client advisory firm that helps entrepreneurs build their dream.', link:'Meet Daniel and Doug', linkHref:'#team'})
 + `<section class="section" id="team"><div class="container"><div class="section-heading split"><div><span class="eyebrow">WHO WE ARE</span><h2>Two partners.<br><em>One team for your business.</em></h2></div><p>Licensed tax expertise and an owner’s view, under one roof.</p></div>
   <div class="fg-team">${[['Doug Sevre, EA','Enrolled Agent','Doug is an Enrolled Agent, licensed by the IRS to represent taxpayers.','[Full bio coming from Doug.]'],['Daniel Lawrie','Owner and operator','Daniel has owned and run small businesses himself, and knows the pressure owners carry.','[Full bio coming from Daniel.]']].map(p => `<article><span class="fg-initial">${p[0].split(' ').slice(0,2).map(w => w[0]).join('')}</span><span class="eyebrow">${esc(p[1].toUpperCase())}</span><h3>${esc(p[0])}</h3><p class="fg-lead">${esc(p[2])}</p><p class="fg-placeholder">${esc(p[3])}</p></article>`).join('')}</div></div></section>`
 + `<section class="section mint"><div class="container"><div class="section-heading"><span class="eyebrow">WHAT WE BELIEVE</span><h2>Principles that guide<br>every recommendation.</h2><p>Plain-spoken advice starts with a clear set of commitments.</p></div><div class="values-grid">${[['Fluency','Know your business as well as you know your craft. We explain; we don’t lecture.'],['The Whole Picture','Tax, books, people and operations affect each other. We watch all of them together.'],['Plan, Don’t Discover','The problems that sink a business can usually be seen coming. We look early and often.'],['Warm, Never Judgmental','Messy books and late filings are common. We meet you where you are and fix it together.']].map((v, i) => `<article><span class="value-number">0${i + 1}</span><h3>${esc(v[0])}</h3><p>${esc(v[1])}</p></article>`).join('')}</div></div></section>`
 + closing('Let’s talk about<br>your business.');


const priceCards = (set, key) => `<div class="fg-prices ${set.cards.length === 3 ? 'three' : ''}">${set.cards.map(c => { const p = c.price[band[key]];
 return `<article class="fg-price ${c.pop ? 'pop' : ''}">${c.pop ? '<span class="fg-badge">MOST POPULAR</span>' : ''}<h3>${esc(c.n)}</h3><p class="fg-sub">${esc(c.sub)}</p>
 <div class="fg-amt">${p ? `<b>${p}</b><span>${esc(c.per)}</span>` : `<b class="q">Custom quote</b>`}</div>
 <ul>${c.items.map(x => `<li>${ic('check', 15)}<span>${esc(x)}</span></li>`).join('')}</ul>
 <a class="button ${c.pop ? '' : 'fg-ghost'}" href="${BOOKING_URL}">Book a Discovery Call${ic('arrow-up-right', 16)}</a></article>`; }).join('')}</div>`;
const bandPicker = (set, key) => `<div class="fg-stages fg-bands" data-set="${key}"><span class="eyebrow">${esc(set.label.toUpperCase())}</span>${set.bands.map((b, i) => `<button type="button" class="fg-chip" data-band="${i}" aria-pressed="${i === band[key]}">${esc(b)}</button>`).join('')}</div>`;
P['/pricing'] = () => hero({cls:'client-hero', crumbs:[['Home','/'],['Pricing']], eyebrow:'CLEAR PACKAGES. NO SURPRISES.', title:['Packages','& Pricing.'], intro:'Every engagement starts with a discovery call, then a diagnostic. Pick your size or your phase below to see your starting price.', link:'See the Packages', linkHref:'#books'})
 + `<section class="section clients" id="books"><div class="container">${heading('BOOKS & TAX', 'Your numbers and your taxes.', 'One monthly package.', 'Priced by your monthly expenses. Your final price is set after the diagnostic.')}
   ${bandPicker(FIN, 'fin')}<div id="price-fin">${priceCards(FIN, 'fin')}</div>
   <p class="fg-fine">${ic('circle-check', 17)}The diagnostic fee is credited toward your first month when you sign up.</p></div></section>`
 + `<section class="section mint" id="strategy-pricing"><div class="container">${heading('STRATEGY', 'Your vision and your plan.', 'A weekly rhythm to carry it out.', 'Priced by where your business is today. Your phase is confirmed in the diagnostic.')}
   ${bandPicker(STRAT, 'strat')}<div id="price-strat">${priceCards(STRAT, 'strat')}</div>
   <p class="fg-fine">${ic('circle-check', 17)}The diagnostic fee is credited toward your first month when you sign up.</p></div></section>`
 + `<section class="section" id="addons"><div class="container">${heading('ADD-ONS AND ONE-TIME WORK', 'Add what you need.', 'When you need it.', 'Available with any package or on their own. We’ll quote them after the diagnostic.')}
   <div class="focus-grid fg-addons">${ADDONS.map((a, i) => `<article><span class="focus-number">${String(i + 1).padStart(2, '0')}</span><h3>${esc(a[0])}</h3><p>${esc(a[1])}</p></article>`).join('')}</div></div></section>`
 + consultation() + closing('Not sure which package fits?', 'Book a discovery call. We’ll talk it through and recommend where to start.');

const TIMES = ['9:00 AM','9:30 AM','10:00 AM','11:00 AM','1:00 PM','1:30 PM','2:30 PM','3:00 PM','4:00 PM'];
let bk = {day:null, time:null};
const bookDays = () => { const out = []; const d = new Date(); d.setHours(12, 0, 0, 0); while (out.length < 10) { d.setDate(d.getDate() + 1); if (d.getDay() % 6) out.push(new Date(d)); } return out; };
const fmtDay = d => d.toLocaleDateString('en-US', {weekday:'short', month:'short', day:'numeric'});
const fmtLong = d => d.toLocaleDateString('en-US', {weekday:'long', month:'long', day:'numeric'});
const slotsFor = d => TIMES.filter((t, i) => (d.getDate() * 7 + i * 3) % 5 !== 0);
const bookPanel = () => { const days = bookDays(); if (!bk.day) bk.day = days[0].toDateString(); const day = days.find(d => d.toDateString() === bk.day) || days[0];
 return `<div class="consult-panel fg-book" id="booker"><span class="eyebrow">STEP 1 · PICK A DAY</span>
  <div class="fg-days">${days.map(d => `<button type="button" class="fg-chip" data-day="${d.toDateString()}" aria-pressed="${d.toDateString() === bk.day}">${esc(fmtDay(d))}</button>`).join('')}</div>
  <span class="eyebrow">STEP 2 · PICK A TIME <em>(Pacific time)</em></span>
  <div class="fg-times">${slotsFor(day).map(t => `<button type="button" class="fg-chip" data-time="${t}" aria-pressed="${t === bk.time}">${t}</button>`).join('')}</div>
  <span class="eyebrow">STEP 3 · YOUR DETAILS</span>
  <form class="fg-form" id="bookform" novalidate>
   <div class="form-row"><label>Your name<input name="nm" autocomplete="name" placeholder="Your name"><span class="fg-err"></span></label><label>Business name<input name="bz" autocomplete="organization" placeholder="Your business"><span class="fg-err"></span></label></div>
   <div class="form-row"><label>Email address<input name="em" type="email" autocomplete="email" placeholder="you@example.com"><span class="fg-err"></span></label><label>Phone (optional)<input name="ph" type="tel" autocomplete="tel" placeholder="(555) 555-5555"></label></div>
   <fieldset><legend>What are you interested in? Choose any that apply.</legend><div class="fg-pills">${['Bookkeeping','Tax returns','Tax planning','Cash flow','CFO support','Strategy coaching','Fractional COO','Payroll and HR','Not sure yet'].map(x => `<label><input type="checkbox" name="int" value="${x}">${x}</label>`).join('')}</div></fieldset>
   <label>Anything else you’d like to talk about? (optional)<textarea name="ms" rows="3" placeholder="For example: my accountant files and disappears until next year."></textarea></label>
   <span class="fg-err" id="slot-err"></span>
   <button class="button" type="submit">Book My Discovery Call${ic('arrow-up-right', 17)}</button>
   <small class="preview-note">Preview only · No call is booked and no information is sent</small>
  </form></div>`; };
P['/book-a-call'] = () => hero({cls:'client-hero', crumbs:[['Home','/'],['Book a Discovery Call']], eyebrow:'YOUR FIRST STEP', title:['Book a Discovery','Call.'], intro:'A free 15–20 minute call to talk about your business and whether we can help. No documents, no cost and no commitment.', cta2:['Pick a Time','#booking'], link:'How It Works', linkHref:'/how-it-works'})
 + `<section class="section consultation" id="booking"><div class="container editorial"><div>
   <span class="eyebrow">WHAT TO EXPECT</span><h2>A short conversation.<br><em>No pressure.</em></h2>
   <p class="section-subcopy">Pick a time that works for you. We’ll call you at the time you choose, or send a video link if you prefer.</p>
   <div class="preparation-panel" style="margin-top:28px"><div class="preparation-heading">${ic('phone', 22)}<h3>On the call, we’ll</h3></div>${['Listen to what’s going on in your business','Answer your questions about how we work','Tell you honestly whether we can help','Explain the diagnostic, if it fits'].map(p => `<div class="preparation-item">${ic('check', 17)}<span>${p}</span></div>`).join('')}<p>No need to send anything before the call. If a diagnostic makes sense, we’ll ask for documents personally afterward, through a secure link.</p></div></div>
  ${bookPanel()}</div></section>`
 + `<section class="section client-faq" id="questions"><div class="container editorial"><div class="faq-heading"><span class="eyebrow">COMMON QUESTIONS</span><h2>A little more clarity<br><em>before we connect.</em></h2></div>${faqList(FAQ)}</div></section>`;
function wireBook() {
 const box = document.getElementById('booker'); if (!box) return;
 box.addEventListener('click', e => {
  const d = e.target.closest('[data-day]'), t = e.target.closest('[data-time]');
  if (d) { bk.day = d.dataset.day; bk.time = null; const keep = new FormData(document.getElementById('bookform')); box.outerHTML = bookPanel(); const f = document.getElementById('bookform'); for (const [k, v] of keep) { if (k === 'int') { const c = f.querySelector(`[name=int][value="${v}"]`); if (c) c.checked = true; } else if (f.elements[k]) f.elements[k].value = v; } wireBook(); }
  if (t) { bk.time = t.dataset.time; box.querySelectorAll('[data-time]').forEach(x => x.setAttribute('aria-pressed', x === t)); document.getElementById('slot-err').textContent = ''; }
 });
 document.getElementById('bookform').addEventListener('submit', e => {
  e.preventDefault(); const f = e.target, v = n => f.elements[n].value.trim(); let ok = true;
  const setErr = (n, m) => { f.elements[n].parentElement.querySelector('.fg-err').textContent = m; if (m) ok = false; };
  setErr('nm', v('nm') ? '' : 'Please add your name.'); setErr('bz', v('bz') ? '' : 'Please add your business name.');
  setErr('em', /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v('em')) ? '' : 'Please add a valid email address.');
  if (!bk.time) { document.getElementById('slot-err').textContent = 'Please pick a time above.'; ok = false; }
  if (!ok) return;
  const ints = [...f.querySelectorAll('[name=int]:checked')].map(x => x.value);
  const day = new Date(bk.day), li = t => `<li>${ic('check', 15)}<span>${esc(t)}</span></li>`;
  box.innerHTML = `<div class="fg-done" role="status">${ic('circle-check', 48)}<h3>You’re booked (preview).</h3><p>Thanks, ${esc(v('nm').split(' ')[0])}. Your discovery call would be on <b>${esc(fmtLong(day))} at ${esc(bk.time)}</b> Pacific time.</p><ul>${li('A confirmation would go to ' + v('em'))}${ints.length ? li('We’d come ready to talk about ' + ints.join(', ').toLowerCase()) : ''}${li('We’d call you at that time, or send a video link')}${li('No need to prepare anything')}</ul><p class="preview-note" style="margin-top:22px">This is a preview. No call was booked and nothing was sent.</p></div>`;
  box.scrollIntoView({behavior:'smooth', block:'center'});
 });
}

const TITLES = {'/book-a-call':'Book a Discovery Call','/pricing':'Pricing','/':'Client Advisory for Business Owners','/services':'Services','/who-we-help':'Who We Help','/how-it-works':'How It Works','/about':'About'};

/* ---------- chrome ---------- */
const header = path => `<header class="header" id="hdr"><div class="container header-inner"><a aria-label="Fluential Group home" href="/">${brand()}</a>
 <nav class="nav" id="nav" aria-label="Main navigation">
  <a href="/" class="${path === '/' ? 'active' : ''}">Home</a><a href="/how-it-works" class="${path === '/how-it-works' ? 'active' : ''}">How It Works</a><a href="/about" class="${path === '/about' ? 'active' : ''}">About</a><a href="/who-we-help" class="${path === '/who-we-help' ? 'active' : ''}">Who We Help</a><a href="/pricing" class="${path === '/pricing' ? 'active' : ''}">Pricing</a>
  <details class="client-dropdown ${path === '/services' || AREAS.some(a => '/' + a.k === path) ? 'active' : ''}"><summary>Services ${ic('chevron-down', 13)}</summary><div class="client-dropdown-panel"><a href="/services" class="dropdown-overview">Explore all services ${ic('arrow-right', 13)}</a>${AREAS.map(a => `<a href="/${a.k}" class="${path === '/' + a.k ? 'selected' : ''}">${ic(a.icon, 18)}<span>${esc(a.n)}</span>${ic('arrow-up-right', 13)}</a>`).join('')}</div></details>
  <a class="button nav-cta" href="${BOOKING_URL}">Book a Discovery Call${ic('arrow-up-right', 15)}</a></nav>
 <button class="menu-toggle" id="menu" aria-label="Open menu" aria-expanded="false">${ic('menu', 24)}</button></div></header>`;
const footer = () => `<footer><div class="container footer-grid"><div><a href="/">${brand()}</a><p>Fluent in your whole business.<br>Never alone in it.</p></div>
 <div><h4>EXPLORE</h4><a href="/">Home</a><a href="/about">About Us</a><a href="/how-it-works">How It Works</a><a href="/who-we-help">Who We Help</a></div>
 <div><h4>SERVICES</h4>${AREAS.map(a => `<a href="/${a.k}">${esc(a.n)}</a>`).join('')}<a href="/pricing">Pricing</a></div>
 <div><h4>GET IN TOUCH</h4><span>${PHONE}</span><span>${EMAIL}</span><span>Serving Southern California</span><a href="${LINKEDIN_URL}" title="LinkedIn link coming soon">LinkedIn</a></div></div>
 <div class="container footer-bottom"><span>© 2026 Fluential Group. Mock site.</span><span>Books · Tax · Cash flow · Strategy</span></div></footer>`;

const root = document.getElementById('root');
const MOVED = {'/tax':'/books-and-tax','/cash':'/books-and-tax','/ops':'/strategy','/hr':'/pricing','/book':'/book-a-call'};
const norm = p => { p = p.replace(/\/+$/, '') || '/'; if (MOVED[p]) { history.replaceState(null, '', MOVED[p]); p = MOVED[p]; } return P[p] ? p : '/'; };
function render(scrollHash) {
 const path = norm(location.pathname);
 root.innerHTML = header(path) + `<main>${P[path]()}</main>` + footer();
 const a = AREAS.find(x => '/' + x.k === path);
 document.title = (a ? a.n : TITLES[path]) + ' | Fluential Group';
 if (path === '/who-we-help') wireWho();
 if (path === '/book-a-call') wireBook();
 const h = location.hash.slice(1);
 if (path === '/who-we-help' && CATS.some(c => c.k === h)) { sel.cat = CATS.findIndex(c => c.k === h); wireWho(); document.getElementById('picker').scrollIntoView(); }
 else if (h && document.getElementById(h)) document.getElementById(h).scrollIntoView();
 else if (scrollHash !== false) window.scrollTo(0, 0);
}
function wireWho() {
 const cats = document.getElementById('cats'), st = document.getElementById('stages'), res = document.getElementById('result');
 cats.querySelectorAll('[data-cat]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.cat === sel.cat));
 st.querySelectorAll('[data-stage]').forEach(b => b.setAttribute('aria-pressed', b.dataset.stage === sel.stage));
 const c = CATS[sel.cat], s = STAGES[sel.stage];
 res.innerHTML = `<div class="fg-result"><div><span class="eyebrow">${esc(c.n.toUpperCase())} · ${esc(sel.stage.toUpperCase())}</span><h3>${esc(c.msg)}</h3>${bookBtn()}</div>
  <dl><dt>WHERE YOU ARE</dt><dd>${esc(s[0])}</dd><dt>WHY ONE TEAM</dt><dd>Your bookkeeper, tax preparer and payroll company each see one piece. Get one team that sees the whole business.</dd><dt>WHERE TO START</dt><dd>A fresh look at last year’s return and books shows where money is slipping away and what to fix first. Most owners in your spot start with a diagnostic, then <a href="/pricing" class="inline-link" style="margin:0;padding-bottom:2px">${esc(s[1])}</a>.</dd></dl></div>`;
 if (!cats.dataset.wired) {
  cats.dataset.wired = 1;
  cats.addEventListener('click', e => { const b = e.target.closest('[data-cat]'); if (!b) return; sel.cat = +b.dataset.cat; wireWho(); st.scrollIntoView({behavior:'smooth', block:'start'}); });
  st.addEventListener('click', e => { const b = e.target.closest('[data-stage]'); if (!b) return; sel.stage = b.dataset.stage; wireWho(); const r = res.getBoundingClientRect(); if (r.bottom > innerHeight) res.scrollIntoView({behavior:'smooth', block:'center'}); });
 }
}
document.addEventListener('click', e => {
 if (e.target.closest('[data-motion]')) { motion = !motion; document.querySelectorAll('.hero-motion').forEach(i => i.src = `/graphics/${motion ? 'financial-motion' : 'financial-still'}.svg`); const b = e.target.closest('[data-motion]'); b.innerHTML = `${ic(motion ? 'pause' : 'play', 12)} ${motion ? 'Pause' : 'Play'} animation`; b.setAttribute('aria-label', (motion ? 'Pause' : 'Play') + ' hero animation'); return; }
 const bb = e.target.closest('[data-band]'); if (bb) { const key = bb.closest('[data-set]').dataset.set; band[key] = +bb.dataset.band; bb.parentElement.querySelectorAll('[data-band]').forEach(x => x.setAttribute('aria-pressed', x === bb)); document.getElementById('price-' + key).innerHTML = priceCards(key === 'fin' ? FIN : STRAT, key); return; }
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
