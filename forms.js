const whatsappDigits = (config.whatsapp || '').replace(/\D/g, '');
const ready = /^[1-9]\d{7,14}$/.test(whatsappDigits);
const addressText = (config.address || '').trim();
const landmarkText = (config.landmark || '').trim();
const timingsText = (config.timings || '').trim();
const phoneText = (config.phone || '').trim();
const phoneHref = phoneText.replace(/[^\d+]/g, '');
const emailText = (config.email || '').trim();
const mapQuery = (config.mapQuery || '').trim() || addressText;
const mapLink = /^https:\/\/(maps\.app\.goo\.gl|(www\.)?google\.[a-z.]+\/maps)\//.test((config.mapLink||'').trim())
  ? config.mapLink.trim()
  : (mapQuery ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}` : '');
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

function field(label,name,options,extra='',required=true){
  const star = required ? '<span class="req" aria-hidden="true">*</span>' : '';
  const control = options
    ? `<select class="form-select" ${required?'required':''} name="${name}"><option value="">Select…</option>${options.map(o=>`<option>${o}</option>`).join('')}</select>`
    : `<input class="form-control" ${required?'required':''} name="${name}" ${extra}>`;
  return `<label>${label}${star}${control}</label>`;
}

function inquiry(admission){
  const title = admission ? 'Admission request' : 'Course inquiry';
  return `<form method="dialog" id="${admission?'admission':'inquiry'}" class="${admission?'admission-card':'inquiry-card'}" aria-label="${title}" novalidate>
    <span class="form-badge"><i class="fa-solid ${admission?'fa-graduation-cap':'fa-comments'}" aria-hidden="true"></i>${admission?'New Student Admission':'General Inquiry'}</span>
    <h2>${admission?'Admission form':'Ask a question'}</h2>
    <p>${admission?'Request a place in a batch. Admission is subject to confirmation by the institute.':'Ask about fees, batch schedules, subjects, live classes or study material.'}</p>
    ${field(admission?'Student’s full name':'Your name','Name',null,'autocomplete="name" minlength="2" maxlength="70" placeholder="Enter full name"')}
    ${field('Mobile number','Mobile',null,'type="tel" autocomplete="tel" placeholder="10 digits or +91 9XXXXXXXXX" maxlength="16"')}
    ${admission
      ? `<div class="pair">${field('Current class','Class',['9','10','11','12','12 completed'])}${field('School board','Board',['CBSE','UP Board','ICSE','ISC','Other'])}</div>
         ${field('Preferred course','Course',courses.map(c=>c[0]))}`
      : field('Inquiry topic','Topic',['Fees and admissions','Batch timings','Course guidance','Live classes','Study material','Other'])}
    <label>${admission?'Additional questions (optional)':'Message<span class="req" aria-hidden="true">*</span>'}
      <textarea class="form-control" rows="4" name="Message" maxlength="600" ${admission?'':'required minlength="10"'} placeholder="${admission?'Share preferred timings, target exam or questions':'Write at least 10 characters'}"></textarea>
    </label>
    ${ready
      ? '<p class="note is-ready" role="status"></p>'
      : '<p class="note" role="status"><i class="fa-solid fa-triangle-exclamation" aria-hidden="true" style="margin-right:6px"></i>Setup needed — the institute’s WhatsApp number is not configured yet in config.js. Validation works, but inquiries cannot be routed until a valid number is added.</p>'}
    <button type="submit" class="pill solid"><i class="fa-solid ${admission?'fa-file-signature':'fa-paper-plane'}" aria-hidden="true"></i> ${admission?'Request admission':'Submit inquiry'} ${arrow}</button>
  </form>`;
}

function contact(){
  return intro(
    'Contact Us',
    'Use the general inquiry form for questions or the admission form to request a batch. All inquiries go straight to the institute’s WhatsApp.',
    button('#inquiry','General inquiry','outline','fa-solid fa-envelope')+button('#admission','Admission form','solid','fa-solid fa-file-signature')+button('#location','Map & location','soft-btn','fa-solid fa-location-dot')
  )+
  `<section class="wrap contact-strip" aria-label="Quick contact options">
    ${[
      ['fa-brands fa-whatsapp','WhatsApp',ready?(phoneText||`+${whatsappDigits}`):'Number coming soon',ready?`https://wa.me/${whatsappDigits}`:'#inquiry',ready?'Chat with us':'Use the form below'],
      ['fa-solid fa-phone-volume','Call us',phoneText||'Number coming soon',phoneText?`tel:${phoneHref}`:'#inquiry',phoneText?'Call now':'Use the form below'],
      ['fa-regular fa-envelope','Email',emailText||'Email coming soon',emailText?`mailto:${emailText}`:'#inquiry',emailText?'Write to us':'Use the form below'],
      ['fa-solid fa-map-location-dot','Visit us',landmarkText||addressText||'Address coming soon','#location','See on map']
    ].map(([icon,label,value,href,cta])=>`<a class="cs-card" href="${href}"${href.startsWith('http')?' target="_blank" rel="noopener noreferrer"':''}>
      <span class="cs-icon"><i class="${icon}" aria-hidden="true"></i></span>
      <span class="cs-label">${label}</span>
      <span class="cs-value">${esc(value)}</span>
      <span class="cs-cta">${cta} <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></span>
    </a>`).join('')}
  </section>
  <section class="wrap pair forms">${inquiry(false)}${inquiry(true)}</section>
  <section class="wrap" id="location">
    <div class="section-head">
      <small><i class="fa-solid fa-location-dot" aria-hidden="true"></i> Visit or locate us</small>
      <h2>Find us on the map</h2>
      <p>Drop by the institute to meet the faculty, see the classrooms and discuss the right batch for your class and target exam.</p>
    </div>
    <div class="location-grid">
      <div class="map-card">
        ${mapQuery
          ? `<iframe title="Prisanavi Classes location on Google Maps" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen src="https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&amp;z=17&amp;output=embed"></iframe>`
          : `<div class="mapempty"><div class="mapempty-inner">
              <div class="mapempty-icon" aria-hidden="true"><i class="fa-solid fa-map-location-dot"></i></div>
              <h3>Map coming soon</h3>
              <p>Our exact location will appear here shortly. Meanwhile, send an inquiry and we’ll share directions.</p>
            </div></div>`}
      </div>
      <div class="location-card">
        <div class="loc-row">
          <small><i class="fa-solid fa-map-location-dot" aria-hidden="true"></i>Institute address</small>
          <p id="address-display" class="${addressText?'':'is-empty'}"></p>
        </div>
        <div class="loc-row">
          <small><i class="fa-solid fa-signs-post" aria-hidden="true"></i>Landmark / directions</small>
          <p id="landmark-display" class="${landmarkText?'':'is-empty'}"></p>
        </div>
        <div class="loc-row">
          <small><i class="fa-regular fa-clock" aria-hidden="true"></i>Office / class hours</small>
          <p id="timings-display" class="${timingsText?'':'is-empty'}"></p>
        </div>
        ${phoneText||emailText ? `<div class="loc-row">
          <small><i class="fa-solid fa-phone-volume" aria-hidden="true"></i>Phone &amp; email</small>
          <p>${phoneText?`<a href="tel:${esc(phoneHref)}">${esc(phoneText)}</a>`:''}${phoneText&&emailText?'<br>':''}${emailText?`<a href="mailto:${esc(emailText)}">${esc(emailText)}</a>`:''}</p>
        </div>` : ''}
        ${mapLink
          ? `<a class="pill solid" target="_blank" rel="noopener noreferrer" href="${esc(mapLink)}"><i class="fa-solid fa-diamond-turn-right" aria-hidden="true"></i> Get directions ${arrow}</a>`
          : ''}
      </div>
    </div>
  </section>`;
}

function setupForms(){
  $('#address-display').textContent = addressText || 'Full address will be updated here soon.';
  $('#landmark-display').textContent = landmarkText || 'Ask us for directions in the inquiry form.';
  $('#timings-display').textContent = timingsText || 'Share your preferred timing in the inquiry form.';

  const params = new URLSearchParams(location.search);
  const index = params.get('course');
  if(index !== null && /^\d+$/.test(index) && courses[Number(index)]){
    $('#admission select[name=Course]').value = courses[Number(index)][0];
  }
  const noteParam = params.get('note');
  if(noteParam && $('#inquiry textarea')){
    $('#inquiry textarea').value = noteParam.slice(0,600);
    $('#inquiry select[name=Topic]').value = 'Course guidance';
  }

  for(const form of document.forms){
    function validate(){
      const {Name,Mobile,Message} = form.elements;
      Name.setCustomValidity(/\p{L}/u.test(Name.value) && Name.value.trim().length >= 2 ? '' : 'Please enter your name (at least 2 letters).');
      Mobile.setCustomValidity(/^(?:\+?91)?[6-9]\d{9}$/.test(Mobile.value.replace(/[\s-]/g,'')) ? '' : 'Enter a valid 10-digit Indian mobile number, optionally starting with +91.');
      Message.setCustomValidity(Message.required && Message.value.trim().length < 10 ? 'Please write at least 10 characters.' : '');
    }

    form.oninput = validate;
    form.addEventListener('invalid', () => form.classList.add('was-validated'), true);

    form.onsubmit = e => {
      e.preventDefault();
      validate();
      form.classList.add('was-validated');
      if(!form.reportValidity()) return;

      const status = form.querySelector('.note');
      if(!ready){
        status.className = 'note';
        status.innerHTML = '<i class="fa-solid fa-triangle-exclamation" aria-hidden="true" style="margin-right:6px"></i>Form validated, but nothing was sent. Setup needed — add a valid institute WhatsApp number in config.js to route inquiries.';
        return;
      }

      const lines = [form.getAttribute('aria-label') + ' — Prisanavi Classes'];
      for(const [key,value] of new FormData(form)){
        if(value.trim()) lines.push(`${key}: ${value.trim()}`);
      }
      window.open(`https://wa.me/${whatsappDigits}?text=${encodeURIComponent(lines.join('\n'))}`,'_blank','noopener,noreferrer');
      status.className = 'note is-ready';
      status.innerHTML = '<i class="fa-solid fa-circle-check" aria-hidden="true" style="margin-right:6px"></i>Draft opened in WhatsApp. Press Send there to complete your inquiry. If no tab opened, allow pop-ups and submit again.';
    };
  }
}

// Render active page
$('#main').innerHTML = [
  home,
  about,
  coursesPage,
  gallery,
  blog,
  faq,
  contact
][page]();

if(page === 3){
  bindFilters(name => {
    $('#photos').innerHTML = scenes.map(([t,d,g],i) => name==='All' || g===name
      ? `<button type="button" class="tile gallery-tile" data-image="${i}"><div class="tile-media">${photo(i,d)}<span class="badge-tag">${g}</span></div><h3>${t}</h3><span>${d}</span></button>`
      : '').join('');
  });
}

if(page === 5){
  const input = $('#faq-search');
  const countEl = $('#faq-count');
  const emptyEl = $('#faq-empty');
  const clearBtn = $('#faq-clear');
  const updateFaq = () => {
    const query = input.value.trim().toLowerCase();
    clearBtn.hidden = !query;
    let visible = 0;
    $$('.faq details').forEach(d => {
      const match = d.textContent.toLowerCase().includes(query);
      d.hidden = !match;
      if(match) visible++;
    });
    $$('.faq>div[id^=topic-]').forEach(group => {
      group.hidden = !group.querySelector('details:not([hidden])');
    });
    emptyEl.hidden = visible > 0;
    countEl.textContent = query ? `Showing ${visible} matching question${visible===1?'':'s'}` : `Showing all ${visible} questions across ${Object.keys(answers).length} topics`;
  };
  input.oninput = updateFaq;
  updateFaq();
}

if(page === 6) setupForms();
expandPages();

// Every page gets the home-style photo hero: inner pages wrap their banner
// content in the red title tab over a photo, and the logo sits on the photo.
(() => {
  // [photo, focus]: chosen so the top-left corner behind the logo stays light
  const pageHeroPhoto = {1:[11,'20% 30%'], 2:[6,'50% 30%'], 3:[2,'25% 0%'], 4:[15,'50% 30%'], 5:[3,'50% 0%'], 6:[4,'50% 40%']};
  const banner = document.querySelector('#main > .intro, #main > .ab-banner');
  if (banner && page !== 0) {
    const inner = banner.querySelector('.wrap') || banner;
    const hero = document.createElement('section');
    hero.className = 'u-hero u-hero-page';
    hero.setAttribute('aria-label', titles[page] || 'Page header');
    hero.innerHTML = `<div class="u-hero-frame"><div class="u-hero-photo">${photo((pageHeroPhoto[page] || [10])[0], '', 'eager').replace('<img ', `<img style="object-position:${(pageHeroPhoto[page] || [])[1] || '50% 40%'}" `)}</div><div class="u-hero-title u-page-tab"></div></div>`;
    hero.querySelector('.u-page-tab').append(...inner.childNodes);
    banner.replaceWith(hero);
  }
  const frame = document.querySelector('#main .u-hero-frame');
  if (!frame) return;
  document.body.classList.add('has-photo-hero');
  frame.insertAdjacentHTML('beforeend', '<span class="u-hero-notch" aria-hidden="true"></span>');
  const tab = document.querySelector('header .bar > .brand');
  const syncTab = () => tab && document.documentElement.style.setProperty('--tabw', `${tab.offsetWidth}px`);
  syncTab();
  addEventListener('resize', syncTab, {passive:true});
  addEventListener('scroll', () => { if (scrollY < 40) requestAnimationFrame(syncTab); }, {passive:true});
  document.fonts && document.fonts.ready.then(syncTab);
})();

// Scroll-reveal for section content + floating back-to-top button
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!reduce && 'IntersectionObserver' in window){
    const targets = $$('#main > section, #main > .band, #main > div:not(.intro):not(.hero-wrap)').filter(el => el.getBoundingClientRect().top > innerHeight * 0.9);
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if(en.isIntersecting){ en.target.classList.add('is-in'); io.unobserve(en.target); }
    }), {rootMargin:'0px 0px -8% 0px', threshold:0.06});
    targets.forEach(el => { el.classList.add('reveal'); io.observe(el); });
  }
  document.body.insertAdjacentHTML('beforeend','<a href="#main" class="to-top" aria-label="Back to top"><i class="fa-solid fa-arrow-up" aria-hidden="true"></i></a>');
  const toTop = $('.to-top');
  const sync = () => toTop.classList.toggle('show', scrollY > 700);
  addEventListener('scroll', sync, {passive:true});
  sync();
})();

document.addEventListener('click', e => {
  const b = e.target.closest('button');
  if(!b) return;
  for(const [key,show] of Object.entries({course:showCourse, story:showStory, image:showImage})){
    if(key in b.dataset) show(+b.dataset[key]);
  }
});

if(location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
