// Filters, the inbox, the picture viewer and the form. The pages can still be read without this file.
{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const press = (list, on) => list.forEach(b => {
    const y = b === on;
    b.setAttribute('aria-pressed', y);
    b.style.background = y ? '#0F2A20' : '#F5F1E6';
    b.style.color = y ? '#F5F1E6' : '#0F2A20';
  });

  // Work: show one kind at a time
  const kinds = $$('[data-pick-work]');
  kinds.forEach(b => b.addEventListener('click', () => {
    press(kinds, b);
    $$('[data-type]').forEach(c => { c.hidden = b.dataset.pickWork !== 'All work' && c.dataset.type !== b.dataset.pickWork; });
  }));

  // Social posts: one company at a time. A link such as social-posts.html#totc opens that company.
  const companies = $$('[data-pick-company]');
  if (companies.length) {
    const groups = $$('[data-company]');
    const show = name => {
      press(companies, companies.find(b => b.dataset.pickCompany === name));
      groups.forEach(g => { g.hidden = g.dataset.company !== name; });
    };
    const fromLink = () => { const g = groups.find(x => '#' + x.id === location.hash); show(g ? g.dataset.company : groups[0].dataset.company); };
    companies.forEach(b => b.addEventListener('click', () => show(b.dataset.pickCompany)));
    addEventListener('hashchange', fromLink);
    fromLink();
  }

  // Samples: two filters, and the full list behind a button
  const kind = $('#kind'), field = $('#field');
  if (kind) {
    const cards = $$('article[data-kind]'), all = $('#all');
    let open = false;
    const run = () => {
      const k = kind.selectedIndex ? kind.value : '', f = field.selectedIndex ? field.value : '';
      let n = 0;
      cards.forEach(c => {
        const hit = (!k || c.dataset.kind === k) && (!f || c.dataset.field.split('|').includes(f));
        if (hit) n++;
        c.hidden = !hit || (!k && !f && !open && 'extra' in c.dataset);
      });
      all.hidden = Boolean(k || f || open);
      $('#none').hidden = n > 0;
      $('#count').textContent = n === 1 ? '1 sample' : n + ' samples';
    };
    kind.addEventListener('change', run);
    field.addEventListener('change', run);
    all.addEventListener('click', () => { open = true; run(); });
    $('#reset').addEventListener('click', () => { kind.selectedIndex = field.selectedIndex = 0; open = true; run(); });
    run();
  }

  // Newsletters: pick an email on the left, read it on the right
  const inbox = $('[data-inbox]');
  if (inbox) {
    const tabs = $$('[data-email]', inbox), bodies = $$('[data-body]', inbox);
    const show = i => {
      tabs.forEach(b => {
        const y = b.dataset.email === i;
        b.setAttribute('aria-pressed', y);
        b.style.background = y ? '#44233A' : 'transparent';
        b.style.color = y ? '#F5F1E6' : '#0F2A20';
        $('[data-soft]', b).style.color = y ? '#E2BB74' : '#4C5C53';
      });
      bodies.forEach(x => { x.hidden = x.dataset.body !== i; });
    };
    tabs.forEach(b => b.addEventListener('click', () => {
      show(b.dataset.email);
      const top = bodies[0].parentElement.getBoundingClientRect().top;
      if (top > innerHeight * .6 || top < 0) bodies[0].parentElement.scrollIntoView();
    }));
    show(inbox.dataset.inbox);
  }

  // Designs: one large picture. A link such as designs.html#post-monthly-spot opens that one.
  const thumbs = $$('.thumb');
  if (thumbs.length) {
    let at = 0;
    const show = i => {
      at = (i + thumbs.length) % thumbs.length;
      const t = thumbs[at];
      $('#big').src = t.dataset.src;
      $('#big').alt = t.dataset.alt;
      $('#d-title').textContent = t.getAttribute('aria-label');
      $('#d-kind').textContent = t.dataset.kind;
      $('#d-count').textContent = (at + 1) + ' of ' + thumbs.length;
      thumbs.forEach(x => { x.setAttribute('aria-pressed', x === t); x.style.borderColor = x === t ? '#B4842F' : '#F5F1E6'; });
    };
    const fromLink = () => { const i = thumbs.findIndex(t => '#' + t.dataset.slug === location.hash); if (i >= 0) show(i); };
    thumbs.forEach((t, i) => t.addEventListener('click', () => show(i)));
    $('#d-prev').addEventListener('click', () => show(at - 1));
    $('#d-next').addEventListener('click', () => show(at + 1));
    addEventListener('hashchange', fromLink);
    fromLink();
  }

  // Work with me: sends to your inbox through Web3Forms. If that fails, offers a filled in email instead.
  const form = $('#form');
  if (form) {
    const to = 'mkmarasigan.work@gmail.com', button = $('#form-send');
    const view = s => {
      $('#form-open').hidden = s === 'sent';
      $('#form-sent').hidden = s !== 'sent';
      $('#form-failed').hidden = s !== 'failed';
      button.disabled = s === 'busy';
      button.textContent = s === 'busy' ? 'Sending…' : 'Send it over';
    };
    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (button.disabled) return;
      const f = new FormData(form), name = f.get('name'), email = f.get('email'), message = f.get('message'), work = f.get('work') || 'Not said';
      $('#form-reply').textContent = email;
      if (f.get('_honey')) { view('sent'); return; }
      $('#form-mailto').href = 'mailto:' + to + '?subject=' + encodeURIComponent('Work with me: ' + name) + '&body=' + encodeURIComponent(message + '\n\nKind of work: ' + work + '\n\n' + name + '\n' + email);
      view('busy');
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ access_key: '00fdce79-a778-408e-a47d-e514d5880a65', subject: 'Work with me: ' + name, from_name: 'Portfolio site', name, email, 'Kind of work': work, message })
        });
        const out = await res.json();
        if (!res.ok || String(out.success) !== 'true') throw new Error('not sent');
        view('sent');
      } catch (err) { view('failed'); }
    });
    $('#form-again').addEventListener('click', () => { form.reset(); view('open'); });
  }
}
