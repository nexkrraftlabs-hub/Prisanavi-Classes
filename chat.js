// Prisanavi Classes — on-page chat assistant.
// Rule-based (no server, no AI API): matches keywords in English, Hindi and
// Hinglish, replies in the visitor's style (Hinglish by default) and always
// offers Call / WhatsApp for anything it cannot answer, such as fees.
(() => {
  const inst = window.institute || {};
  const waDigits = String(inst.whatsapp || '').replace(/\D/g, '');
  const telDigits = String(inst.phone || '').replace(/[^\d+]/g, '');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const waLink = text => waDigits ? `https://wa.me/${waDigits}?text=${encodeURIComponent(text)}` : 'contact.html#inquiry';
  const callLink = telDigits ? `tel:${telDigits}` : 'contact.html';
  const list = window.courses || (typeof courses !== 'undefined' ? courses : []);

  // ---------- language: Hinglish unless the visitor clearly writes English ----------
  const HI = /\b(kya|kyaa|hai|h|hain|kaise|kaisa|kitna|kitni|kitne|batao|bataye|bataiye|btao|mujhe|muje|chahiye|chaiye|kab|kaha|kahan|kahaan|haan|ha|nahi|nhi|bhai|sir ji|ji|aap|apka|aapka|mera|meri|padhai|padhna|padhate|hota|hoti|milega|milegi|karna|krna|kro|karo|ke|ka|ki|ko|se|mein|mai|me|aur|bhi|wala|wali|vala|kon|kaun|kaunsa|konsa)\b|[\u0900-\u097F]/i;
  const EN = /\b(what|how|where|when|which|is|are|do|does|the|please|tell|about|your|you|fees|price|available|timing|location|join)\b/i;
  let lang = 'hi';
  const detect = t => { if(HI.test(t)) lang = 'hi'; else if(EN.test(t)) lang = 'en'; return lang; };
  const L = (hi, en) => lang === 'en' ? en : hi;

  // ---------- course helpers ----------
  const courseHi = [
    'Jinka syllabus ho chuka hai, unke liye timed mixed sets — Physics, Chemistry aur Maths ke topics ke beech jaldi switch karna aur galtiyon ki error-log revision.',
    'NEET ke Physics aur Chemistry portion pe focus — formula recall, quick numericals aur options eliminate karna. (Biology is course mein nahi hai.)',
    'Class 11 aur 12 Physics ka poora revision — motion, energy, electricity, optics — aur grouped formula sheets.',
    'Algebra, geometry, matter aur motion ki mazboot neev. Sawaal ko pehle diagram ya equation mein badalna seekhte hain.',
    'Board exam ki taiyari — structured answers, labelled diagrams aur step-by-step calculations (light, chemical reactions, quadratic equations).',
    'Class 11 ka jump aasaan — vectors, mole calculations, functions. Har definition ke saath worked example aur practice.',
    'Board revision — derivations, multi-step numericals aur likhit explanations (electrostatics, solutions, calculus).',
    'UP Board ki kitaabon ke hisaab se chapter-by-chapter padhai, likhit answers aur numerical practice ke saath.',
    'NCERT examples se shuru, phir naye diagrams aur case-based questions. Saaf reasoning aur sahi notation pe zor.',
    'ICSE (9–10) aur ISC (11–12) syllabus ke hisaab se precise definitions, graph reading aur structured solutions.'
  ];
  const courseCard = i => {
    const c = list[i]; if(!c) return '';
    return `<div class="pc-course"><span class="pc-badge">${esc(c[5])}</span><strong>${esc(c[0])}</strong>
      <span class="pc-sub"><i class="fa-solid fa-book-open" aria-hidden="true"></i> ${esc(c[1])}</span>
      <p>${esc(L(courseHi[i] || c[3], c[3]))}</p>
      <span class="pc-sub"><i class="fa-solid fa-video" aria-hidden="true"></i> ${L('Mode: Live App aur Classroom','Mode: Live on App & Classroom')}</span>
      <span class="pc-links"><a href="courses.html#course-${i}">${L('Details dekhein','View details')}</a><a href="contact.html?course=${i}#admission">${L('Admission form','Admission form')}</a></span></div>`;
  };
  const allCourses = () => `${L('Hamare yahan ye courses hain 👇','Here are our courses 👇')}
    <ul class="pc-list">${list.map((c,i)=>`<li><button type="button" data-ask="course:${i}">${esc(c[0])}</button><span>${esc(c[1])}</span></li>`).join('')}</ul>
    ${L('Kisi bhi course pe tap karke poori jaankari lijiye.','Tap any course for details.')}`;

  // ---------- intents (first match wins; order matters) ----------
  const has = (t, re) => re.test(t);
  const intents = [
    {id:'about', re:/kab se|since when|established|kitne saal se|kab shuru/i},
    {id:'fees', re:/fee|fees|fess|kitna|kitne|price|cost|charge|paisa|paise|rupee|₹|शुल्क|फीस/i},
    {id:'timing', re:/time|timing|timings|kab|schedule|samay|hours|baje|batch time|समय/i},
    {id:'address', re:/address|kaha|kahan|kahaan|location|map|direction|where|jagah|pata|lucknow|malhaur|पता/i},
    {id:'online', re:/online|\bapp\b|application|play\s*store|\blive\b|\bmobile\b|tablet|digital|ghar se|\bhome\b/i},
    {id:'demo', re:/demo|trial|free class/i},
    {id:'admission', re:/admission|join|enrol|enroll|register|dakhila|seat|प्रवेश|एडमिशन/i},
    {id:'course:1', re:/\bneet\b|medical|doctor|mbbs|नीट/i},
    {id:'course:0', re:/\bjee\b|\biit\b|engineering|engineer|जेईई/i},
    {id:'course:2', re:/physics crash|crash course/i},
    {id:'course:3', re:/\b(class|kaksha|cl)\s*-?\s*(9|ix|nine|nau|9th)\b|\b9th\b|foundation/i},
    {id:'course:4', re:/\b(class|kaksha|cl)\s*-?\s*(10|x|ten|das|10th)\b|\b10th\b/i},
    {id:'course:5', re:/\b(class|kaksha|cl)\s*-?\s*(11|xi|eleven|gyarah|11th)\b|\b11th\b/i},
    {id:'course:6', re:/\b(class|kaksha|cl)\s*-?\s*(12|xii|twelve|barah|12th)\b|\b12th\b/i},
    {id:'course:7', re:/\bup\s*board\b|\bupmsp\b|state board|यूपी/i},
    {id:'course:8', re:/\bcbse\b|\bncert\b/i},
    {id:'course:9', re:/\bicse\b|\bisc\b/i},
    {id:'subjects', re:/subject|biology|bio|maths|math|chemistry|physics|science|vishay/i},
    {id:'faculty', re:/teacher|faculty|\bsir\b|madam|\bmam\b|experience|अध्यापक/i},
    {id:'dpp', re:/\bdpp\b|practice paper|notes|study material|test|mock/i},
    {id:'courses', re:/course|courses|batch|batches|class|classes|kaunsa|konsa|kya padhate|program|पाठ्यक्रम|कोर्स/i},
    {id:'contact', re:/contact|call|phone|number|whatsapp|whats app|wa\b|baat|email|mail|sampark/i},
    {id:'about', re:/about|kab se|since|established|kaun ho|institute|prisanavi|students/i},
    {id:'thanks', re:/thank|thanks|thx|dhanyavad|dhanyawad|shukriya|ok\b|okay|theek|thik|great|nice|badhiya|धन्यवाद/i},
    {id:'bye', re:/\bbye\b|alvida|good night|tata/i},
    {id:'hello', re:/\b(hi|hii+|hello|helo|hey|namaste|namaskar|pranam|ram ram|salaam|gm|good morning|good evening)\b|नमस्ते/i}
  ];

  const actions = (q) => `<div class="pc-actions">
      <a class="pc-btn pc-call" href="${callLink}"><i class="fa-solid fa-phone" aria-hidden="true"></i> ${L('Call karein','Call us')}</a>
      <a class="pc-btn pc-wa" href="${waLink(q)}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i> WhatsApp</a>
    </div>`;
  const chips = arr => `<div class="pc-chips">${arr.map(([label,ask])=>`<button type="button" data-ask="${esc(ask)}">${esc(label)}</button>`).join('')}</div>`;
  const mainChips = () => chips([
    [L('📚 Courses','📚 Courses'),'courses'], ['🎯 JEE','jee'], ['🩺 NEET','neet'],
    [L('🕓 Timing','🕓 Timings'),'timing'], [L('📍 Address','📍 Address'),'address'],
    [L('💰 Fees','💰 Fees'),'fees'], [L('📱 Online / App','📱 Online / App'),'online']
  ]);

  function answer(id, q){
    if(id.startsWith('course:')){
      const i = +id.split(':')[1];
      return {html: `${L('Ye rahi jaankari 👇','Here are the details 👇')}${courseCard(i)}${L('Fees aur batch ke liye seedha baat kar lijiye:','For fees and batch availability, talk to us directly:')}`, act:true,
        more:[['📚 '+L('Sab courses','All courses'),'courses'],['🕓 Timing','timing'],['📝 Admission','admission']]};
    }
    switch(id){
      case 'hello': return {html: L('Namaste! 🙏 Main Prisanavi Classes ka assistant hoon. Courses, timing, address, fees — jo bhi poochna ho poochiye.','Hello! 🙏 I am the Prisanavi Classes assistant. Ask me about courses, timings, address or fees.'), main:true};
      case 'courses': return {html: allCourses(), act:false, more:[['🎯 JEE','jee'],['🩺 NEET','neet'],['💰 Fees','fees']]};
      case 'fees': return {html: L('Fees course aur batch ke hisaab se alag hoti hai, isliye sahi fees aapko institute se hi pata chalegi. 👇 Call ya WhatsApp kar lijiye, turant bata denge.','Fees depend on the course and batch, so please confirm them with the institute. Call or WhatsApp us 👇'), act:true};
      case 'timing': return {html: L(`Classes <strong>${esc(inst.timings || 'Mon–Sat, 4–8 PM')}</strong> chalti hain — Monday se Saturday, shaam 4 se 8 baje tak. Apne batch ka exact time call karke confirm kar lijiye.`,`Classes run <strong>${esc(inst.timings || 'Mon–Sat, 4–8 PM')}</strong>. Please call to confirm the time of your batch.`), act:true, more:[['📍 Address','address'],['📚 Courses','courses']]};
      case 'address': return {html: `${L('Hamara pata:','Our address:')}<br><strong>${esc(inst.address || '')}</strong>${inst.landmark?`<br><span class="pc-muted">${esc(inst.landmark)}</span>`:''}${inst.mapLink?`<br><a class="pc-map" href="${esc(inst.mapLink)}" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-map-location-dot" aria-hidden="true"></i> ${L('Google Maps pe dekhein','Open in Google Maps')}</a>`:''}`, act:true};
      case 'online': return {html: L('Haan! 📱 Classroom ke saath <strong>live online classes</strong> bhi chalti hain — ghar se judiye aur class mein hi doubt poochiye. Padhai <strong>digital board aur tablet</strong> pe hoti hai, taaki diagrams aur numericals saaf samajh aayein. <strong>Prisanavi Classes app</strong> jaldi Google Play pe aa raha hai — usme live classes, study material aur DPPs milenge.','Yes! 📱 Along with classroom teaching we run <strong>live online classes</strong>. Lessons are taught on a <strong>digital board and tablet</strong>. The <strong>Prisanavi Classes app</strong> is coming soon on Google Play with live classes, study material and DPPs.'), act:true};
      case 'demo': return {html: L('Demo class ke baare mein jaanne ke liye institute se seedha baat kar lijiye 👇','Please contact the institute to ask about a demo class 👇'), act:true};
      case 'admission': return {html: L('Admission ke liye <a href="contact.html#admission">admission form</a> bhariye — ya seedha call/WhatsApp kar lijiye, team aapko guide karegi.','To apply, fill in the <a href="contact.html#admission">admission form</a>, or call/WhatsApp us and the team will guide you.'), act:true};
      case 'faculty': return {html: L('Hamari faculty ke paas <strong>20+ saal</strong> ka padhane ka anubhav hai. Physics, Chemistry aur Maths step-by-step, diagrams aur solved numericals ke saath padhaye jaate hain.','Our faculty have <strong>20+ years</strong> of teaching experience in Physics, Chemistry and Maths.'), act:false, more:[['📚 Courses','courses'],['📱 Online','online']]};
      case 'dpp': return {html: L('Har topic ke baad <strong>Daily Practice Papers (DPPs)</strong>, chapter notes aur tests milte hain, taaki roz practice ho aur galtiyan pakdi ja sakein.','Every topic comes with <strong>Daily Practice Papers (DPPs)</strong>, chapter notes and tests.'), act:false, more:[['📚 Courses','courses'],['💰 Fees','fees']]};
      case 'subjects': return {html: L('Hum <strong>Physics, Chemistry aur Maths</strong> padhate hain — Class 9 se 12 (UP Board, CBSE, ICSE/ISC) aur JEE Main / NEET ke liye. NEET course mein Physics aur Chemistry hai; Biology abhi nahi padhayi jaati.','We teach <strong>Physics, Chemistry and Maths</strong> for Classes 9–12 (UP Board, CBSE, ICSE/ISC) and JEE Main / NEET. The NEET course covers Physics and Chemistry; Biology is not taught.'), act:false, more:[['📚 Courses','courses']]};
      case 'contact': return {html: L(`Seedha baat kijiye 👇<br>📞 <strong>${esc(inst.phone||'')}</strong>${inst.email?`<br>✉️ <a href="mailto:${esc(inst.email)}">${esc(inst.email)}</a>`:''}`,`Reach us directly 👇<br>📞 <strong>${esc(inst.phone||'')}</strong>${inst.email?`<br>✉️ <a href="mailto:${esc(inst.email)}">${esc(inst.email)}</a>`:''}`), act:true};
      case 'about': return {html: L(`Prisanavi Classes ${esc(inst.established||'2020')} se Malhaur, Lucknow mein Class 9–12, JEE Main aur NEET ke students ko Physics, Chemistry aur Maths padha raha hai.`,`Prisanavi Classes has been teaching Physics, Chemistry and Maths to Class 9–12, JEE Main and NEET students in Malhaur, Lucknow since ${esc(inst.established||'2020')}.`), main:true};
      case 'thanks': return {html: L('Aapka swagat hai! 😊 Aur kuch poochna ho to poochiye.','You are welcome! 😊 Anything else?'), main:true};
      case 'bye': return {html: L('All the best padhai ke liye! 📚 Kabhi bhi call ya WhatsApp kar lijiye.','All the best with your studies! 📚 Call or WhatsApp us anytime.'), act:true};
    }
    return {html: L('Maaf kijiye, ye main theek se samajh nahi paaya 🙏 Neeche se koi option chuniye, ya seedha institute se baat kar lijiye:','Sorry, I did not quite get that 🙏 Pick an option below or talk to the institute directly:'), act:true, main:true};
  }

  const match = t => (intents.find(x => has(t, x.re)) || {id:'fallback'}).id;

  // ---------- UI ----------
  document.body.insertAdjacentHTML('beforeend', `
    <button type="button" class="pc-launch" aria-controls="pc-panel" aria-expanded="false">
      <span class="pc-launch-icon"><i class="fa-solid fa-comments" aria-hidden="true"></i></span>
      <span class="pc-launch-text">Poochiye<small>Chat with us</small></span>
    </button>
    <section class="pc-panel" id="pc-panel" role="dialog" aria-label="Chat with Prisanavi Classes" hidden>
      <div class="pc-head">
        <img src="assets/app-icon.svg" alt="" width="38" height="38">
        <div><strong>Prisanavi Classes</strong><span><i></i> Online · Hinglish / English</span></div>
        <button type="button" class="pc-close" aria-label="Close chat"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>
      </div>
      <div class="pc-log" role="log" aria-live="polite"></div>
      <div class="pc-quick">
        <a href="${callLink}"><i class="fa-solid fa-phone" aria-hidden="true"></i> Call</a>
        <a href="${waLink('Namaste, mujhe Prisanavi Classes ke courses ke baare mein jaankari chahiye.')}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i> WhatsApp</a>
      </div>
      <form class="pc-form" autocomplete="off">
        <label class="sr-only" for="pc-input">Type your question</label>
        <input id="pc-input" type="text" maxlength="200" placeholder="Apna sawaal likhiye… (jaise: NEET fees?)">
        <button type="submit" aria-label="Send"><i class="fa-solid fa-paper-plane" aria-hidden="true"></i></button>
      </form>
    </section>`);

  const launch = document.querySelector('.pc-launch');
  const panel = document.getElementById('pc-panel');
  const log = panel.querySelector('.pc-log');
  const input = panel.querySelector('#pc-input');
  let started = false, lastQ = '';

  const scroll = () => { log.scrollTop = log.scrollHeight; };
  const addUser = text => { log.insertAdjacentHTML('beforeend', `<div class="pc-msg pc-me">${esc(text)}</div>`); scroll(); };
  const addBot = (res, q) => {
    const typing = document.createElement('div');
    typing.className = 'pc-msg pc-bot pc-typing';
    typing.innerHTML = '<span></span><span></span><span></span>';
    log.appendChild(typing); scroll();
    setTimeout(() => {
      typing.remove();
      log.insertAdjacentHTML('beforeend', `<div class="pc-msg pc-bot">${res.html}${res.act ? actions(q || 'Namaste, mujhe Prisanavi Classes ke baare mein jaankari chahiye.') : ''}</div>${res.more ? chips(res.more) : res.main ? mainChips() : ''}`);
      scroll();
    }, 450);
  };

  function ask(text){
    const t = String(text).trim(); if(!t) return;
    detect(t);
    addUser(t);
    lastQ = `Namaste, ${t}`;
    addBot(answer(match(t), lastQ), lastQ);
  }

  const open = () => {
    panel.hidden = false; launch.setAttribute('aria-expanded','true'); document.body.classList.add('pc-open');
    if(!started){ started = true; addBot({html: 'Namaste! 🙏 Main <strong>Prisanavi Classes</strong> ka chat assistant hoon.<br>Courses, timing, address, online classes ya admission — Hinglish ya English mein kuch bhi poochiye.', main:true}); }
    if(matchMedia('(min-width:561px)').matches) setTimeout(() => input.focus({preventScroll:true}), 50);
  };
  const close = () => { panel.hidden = true; launch.setAttribute('aria-expanded','false'); document.body.classList.remove('pc-open'); launch.focus(); };

  launch.addEventListener('click', () => panel.hidden ? open() : close());
  panel.querySelector('.pc-close').addEventListener('click', close);
  document.addEventListener('keydown', e => { if(e.key === 'Escape' && !panel.hidden) close(); });
  panel.querySelector('.pc-form').addEventListener('submit', e => { e.preventDefault(); const v = input.value; input.value = ''; ask(v); });
  log.addEventListener('click', e => {
    const b = e.target.closest('[data-ask]'); if(!b) return;
    // remove the chip row that was used, so old choices do not pile up
    const row = b.closest('.pc-chips'); const val = b.dataset.ask; const txt = b.textContent;
    if(row) row.remove();
    addUser(val.startsWith('course:') ? (list[+val.split(':')[1]]||[txt])[0] : txt);
    const label = val.startsWith('course:') ? (list[+val.split(':')[1]]||[txt])[0] : txt.replace(/^[^A-Za-z]+/,'').trim();
    lastQ = `Namaste, mujhe ${label} ke baare mein jaankari chahiye.`;
    addBot(answer(val.startsWith('course:') ? val : match(val), lastQ), lastQ);
  });
})();
