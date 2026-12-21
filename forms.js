const whatsappDigits = (config.whatsapp || '').replace(/\D/g, '');
const ready = /^[1-9]\d{7,14}$/.test(whatsappDigits);
const addressText = (config.address || '').trim();
const landmarkText = (config.landmark || '').trim();
const timingsText = (config.timings || '').trim();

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
    <span class="form-badge"><i class="fa-solid ${admission?'fa-file-signature':'fa-envelope-open-text'}" aria-hidden="true"></i>${admission?'New Student Admission':'General Inquiry'}</span>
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
    <p class="note ${ready?'is-ready':''}" role="status"><i class="fa-solid ${ready?'fa-circle-check':'fa-triangle-exclamation'}" aria-hidden="true" style="margin-right:6px"></i>${ready
      ? 'Ready to send: submitting opens your pre-filled draft in WhatsApp so you can review and press Send.'
      : 'Setup needed — the institute’s WhatsApp number is not configured yet in config.js. Validation works, but inquiries cannot be routed until a valid number is added.'}</p>
    <button type="submit" class="pill solid"><i class="fa-solid ${admission?'fa-file-signature':'fa-paper-plane'}" aria-hidden="true"></i> ${admission?'Request admission':'Submit inquiry'} ${arrow}</button>
  </form>`;
}

function contact(){
  return intro(
    'Contact Us',
    'Use the general inquiry form for questions or the admission form to request a batch. All inquiries are routed directly to the institute’s WhatsApp once configured.',
    button('#inquiry','General inquiry','outline','fa-solid fa-envelope')+button('#admission','Admission form','solid','fa-solid fa-file-signature')+button('#location','Map & location','soft-btn','fa-solid fa-location-dot')
  )+
  `<section class="wrap pair forms">${inquiry(false)}${inquiry(true)}</section>
  <section class="wrap" id="location">
    <small><i class="fa-solid fa-location-dot" aria-hidden="true"></i> Visit or locate us</small>
    <h2>Google Maps &amp; location details</h2>
    <p style="max-width:660px;margin-bottom:26px">Address, directions and institute hours are managed centrally in <code>config.js</code> so nothing is guessed or invented.</p>
    <div class="location-grid">
      <div class="map-card">
        ${addressText
          ? `<iframe title="Prisanavi Classes location on Google Maps" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${encodeURIComponent(addressText)}&amp;output=embed"></iframe>`
          : `<div class="mapempty"><div class="mapempty-inner">
              <div class="mapempty-icon" aria-hidden="true"><i class="fa-solid fa-map-location-dot" style="color:var(--green)"></i></div>
              <h3>Map setup needed</h3>
              <p>Google Maps will appear here automatically once the institute’s postal address is added to <code>window.institute.address</code> inside <code>config.js</code>.</p>
            </div></div>`}
      </div>
      <div class="location-card">
        <div class="loc-row">
          <small><i class="fa-solid fa-location-dot" aria-hidden="true"></i>Institute address</small>
          <p id="address-display" class="${addressText?'':'is-empty'}"></p>
        </div>
        <div class="loc-row">
          <small><i class="fa-solid fa-signs-post" aria-hidden="true"></i>Landmark / directions</small>
          <p id="landmark-display" class="${landmarkText?'':'is-empty'}"></p>
        </div>
        <div class="loc-row">
          <small><i class="fa-solid fa-clock" aria-hidden="true"></i>Office / class hours</small>
          <p id="timings-display" class="${timingsText?'':'is-empty'}"></p>
        </div>
        <div class="loc-row">
          <small><i class="fa-solid fa-route" aria-hidden="true"></i>Inquiry routing</small>
          <p class="${ready?'':'is-empty'}">${ready?'Configured — both forms route validated drafts to WhatsApp.':'Setup needed — add WhatsApp number in config.js to enable form routing.'}</p>
        </div>
        ${addressText
          ? `<a class="pill outline" target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(addressText)}"><i class="fa-solid fa-diamond-turn-right" aria-hidden="true"></i> Open in Google Maps ${arrow}</a>`
          : ''}
      </div>
    </div>
  </section>`;
}

function setupForms(){
  $('#address-display').textContent = addressText || 'Setup needed — add institute address in config.js.';
  $('#landmark-display').textContent = landmarkText || 'Not configured yet (optional field in config.js).';
  $('#timings-display').textContent = timingsText || 'Not configured yet (optional field in config.js).';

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
  () => intro('Our Courses','Compare school coaching, board preparation and short revision courses. Choose any course to inspect its focus areas, try a practice task and request admission.') + catalog() + faqBlock(),
  gallery,
  blog,
  faq,
  contact
][page]();

if(page === 0 || page === 2) setupCourses();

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

document.addEventListener('click', e => {
  const b = e.target.closest('button');
  if(!b) return;
  for(const [key,show] of Object.entries({course:showCourse, story:showStory, image:showImage})){
    if(key in b.dataset) show(+b.dataset[key]);
  }
});

if(location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
