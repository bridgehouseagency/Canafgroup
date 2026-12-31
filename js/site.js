/* Canada For Africa Group — shared header, footer, language switch and small behaviours.
   The header and footer live here once, so every page stays in step. */
{
  const NAV = [
    // A fourth item lists dropdown links shown under that menu item.
    ['index.html', 'About', 'À propos', [['team.html', 'Team', 'Équipe']]],
    ['services.html', 'Services', 'Services'],
    ['projects.html', 'Projects & Impact', 'Projets et impact'],
    ['diaspora-corner.html', 'The Diaspora Corner', 'Le Coin de la Diaspora'],
    ['events.html', 'Events & Involvement', 'Événements et engagement'],
    ['news.html', 'News', 'Actualités'],
    ['contact.html', 'Contact', 'Contact'],
  ];
  const SOCIAL = [
    ['LinkedIn', 'https://www.linkedin.com/company/canafgroup/', 'M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.22 8h4.56v14H.22V8zm7.5 0h4.37v1.92h.06c.61-1.15 2.1-2.37 4.32-2.37 4.62 0 5.47 3.04 5.47 7v7.45h-4.56v-6.6c0-1.58-.03-3.6-2.2-3.6-2.2 0-2.53 1.72-2.53 3.49V22H7.72V8z'],
    ['Facebook', 'https://www.facebook.com/canafgroup', 'M14 8V6c0-.9.6-1.1 1-1.1h2.6V1h-3.6C10 1 9.2 3.9 9.2 5.8V8H6.6v4h2.6v11h4.8V12h3.3l.4-4H14z'],
    ['X (Twitter)', 'https://twitter.com/canafgroup', 'M18.2 2h3.4l-7.4 8.5L23 22h-6.8l-5.3-7-6.1 7H1.4l7.9-9L1 2h7l4.8 6.4L18.2 2zm-1.2 18h1.9L7.1 3.9H5.1L17 20z'],
  ];
  const t = (en, fr) => `<span data-l="en">${en}</span><span data-l="fr">${fr}</span>`;
  const page = document.body.dataset.page || 'index.html';

  const head = document.getElementById('site-header');
  if (head) {
    head.className = 'site-head';
    head.innerHTML = `
      <a class="skip" href="#main">${t('Skip to content', 'Aller au contenu')}</a>
      <div class="wrap top">
        <a class="brand" href="index.html">
          <img src="img/logo-mark.jpg" alt="" width="58" height="58">
          <span>
            <b data-l="en">Canada For Africa Group</b><b data-l="fr">Groupe Canada pour l’Afrique</b>
            <small data-l="en">Groupe Canada pour l’Afrique</small><small data-l="fr">Canada For Africa Group</small>
          </span>
        </a>
        <div class="actions">
          <a class="donate" href="get-involved.html"${page === 'get-involved.html' ? ' aria-current="page"' : ''}>${t('Donate & Get Involved', 'Donner et s’impliquer')}</a>
          <div class="lang" role="group" aria-label="Language / Langue">
            <button type="button" data-set-lang="en" lang="en">EN</button>
            <button type="button" data-set-lang="fr" lang="fr">FR</button>
          </div>
          <button class="menu-btn" aria-expanded="false" aria-controls="nav">${t('Menu', 'Menu')}</button>
        </div>
      </div>
      <nav class="nav" id="nav" aria-label="Main">
        <div class="wrap">
          ${NAV.map(([h, en, fr, sub]) => {
            const link = `<a href="${h}"${h === page ? ' aria-current="page"' : ''}>${t(en, fr)}</a>`;
            if (!sub) return link;
            const inSub = sub.some(s => s[0] === page);
            return `<div class="dd${inSub ? ' active' : ''}">${link}<button type="button" class="dd-btn" aria-expanded="false" aria-label="${en} menu"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4"/></svg></button>
              <div class="dd-menu">${sub.map(([sh, sen, sfr]) => `<a href="${sh}"${sh === page ? ' aria-current="page"' : ''}>${t(sen, sfr)}</a>`).join('')}</div></div>`;
          }).join('')}
          <a class="donate-m" href="get-involved.html">${t('Donate & Get Involved', 'Donner et s’impliquer')}</a>
        </div>
      </nav>
      </div>`;
    const btn = head.querySelector('.menu-btn'), nav = head.querySelector('.nav');
    head.querySelectorAll('.dd-btn').forEach(b => b.addEventListener('click', () => {
      const dd = b.parentElement, open = !dd.classList.contains('open');
      head.querySelectorAll('.dd.open').forEach(d => { d.classList.remove('open'); d.querySelector('.dd-btn').setAttribute('aria-expanded', 'false'); });
      dd.classList.toggle('open', open); b.setAttribute('aria-expanded', open);
    }));
    document.addEventListener('click', e => { if (!e.target.closest('.dd')) head.querySelectorAll('.dd.open').forEach(d => { d.classList.remove('open'); d.querySelector('.dd-btn').setAttribute('aria-expanded', 'false'); }); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') head.querySelectorAll('.dd.open').forEach(d => { d.classList.remove('open'); d.querySelector('.dd-btn').setAttribute('aria-expanded', 'false'); d.querySelector('.dd-btn').focus(); }); });
    btn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
    });
  }

  const foot = document.getElementById('site-footer');
  if (foot) {
    foot.className = 'site-foot';
    foot.innerHTML = `
      <div class="wrap">
        <div class="cols">
          <div>
            <h4>${t('Canada For Africa Group', 'Groupe Canada pour l’Afrique')}</h4>
            <p>${t('Changing the world, from Canada to Africa.', 'Changer le monde, du Canada à l’Afrique.')}</p>
            <p><b>${t('By Mail:', 'Par la poste :')}</b><br>BOX 83-223 MAIN STREET<br>Ottawa, ON K1S 1C4</p>
          </div>
          <div>
            <h4>${t('Explore', 'Explorer')}</h4>
            <ul>${NAV.flatMap(([h, en, fr, sub]) => [[h, en, fr], ...(sub || [])]).filter(([h]) => !['contact.html'].includes(h)).map(([h, en, fr]) => `<li><a href="${h}">${t(en, fr)}</a></li>`).join('')}</ul>
          </div>
          <div>
            <h4>${t('Get involved', 'S’impliquer')}</h4>
            <ul>
              <li><a href="get-involved.html#donate">${t('Donate', 'Faire un don')}</a></li>
              <li><a href="get-involved.html#volunteer">${t('Volunteer', 'Faire du bénévolat')}</a></li>
              <li><a href="get-involved.html#youth">${t('Youth Network', 'Réseau jeunesse')}</a></li>
              <li><a href="get-involved.html#partner">${t('Partner with us', 'Devenir partenaire')}</a></li>
            </ul>
          </div>
          <div>
            <h4>${t('Follow us', 'Suivez-nous')}</h4>
            <div class="social">${SOCIAL.map(([n, h, d]) => `<a href="${h}" target="_blank" rel="noopener" aria-label="${n}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg></a>`).join('')}</div>
            <p style="margin-top:14px">info@canafgroup.org<br><a href="mailto:info@canafgroup.org">${t('Email us', 'Écrivez-nous')}</a></p>
          </div>
        </div>
        <div class="legal">
          <span>© ${new Date().getFullYear()} Canada For Africa Group | Groupe Canada pour l’Afrique. ${t('All rights reserved.', 'Tous droits réservés.')}</span>
          <span>${t('Managed by', 'Géré par')} <a href="https://www.bridgehouseagency.com/" target="_blank" rel="noopener">BridgeHouse</a></span>
        </div>
      </div>`;
  }

  // Language: remembered in this browser when storage is available.
  const setLang = (l) => {
    document.documentElement.dataset.lang = l;
    document.documentElement.lang = l;
    document.querySelectorAll('[data-set-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.setLang === l));
    try { localStorage.setItem('canaf-lang', l); } catch (e) {}
  };
  let saved = 'en';
  try { saved = localStorage.getItem('canaf-lang') || (navigator.language || '').slice(0, 2) === 'fr' && 'fr' || 'en'; } catch (e) {}
  setLang(saved === 'fr' ? 'fr' : 'en');
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-set-lang]');
    if (b) setLang(b.dataset.setLang);
  });

  // Year tabs (Diaspora Corner)
  const tabs = document.querySelectorAll('.years [role=tab]');
  if (tabs.length) {
    const show = (id) => {
      tabs.forEach(b => b.setAttribute('aria-selected', b.getAttribute('aria-controls') === id));
      document.querySelectorAll('.year-panel').forEach(p => p.hidden = p.id !== id);
    };
    tabs.forEach(b => b.addEventListener('click', () => { show(b.getAttribute('aria-controls')); history.replaceState(null, '', '#' + b.getAttribute('aria-controls')); }));
    const pick = () => { const h = location.hash.slice(1); show(document.getElementById(h)?.classList.contains('year-panel') ? h : tabs[0].getAttribute('aria-controls')); };
    addEventListener('hashchange', pick); pick();
  }

  // Donation goal bar: set data-goal and data-raised on .goal
  document.querySelectorAll('.goal').forEach(g => {
    const goal = +g.dataset.goal, raised = +g.dataset.raised;
    const pct = Math.max(0, Math.min(100, Math.round(raised / goal * 100)));
    const fmt = n => '$' + n.toLocaleString('en-CA');
    g.querySelector('.progress i').style.width = pct + '%';
    g.querySelector('[data-raised-out]').textContent = fmt(raised);
    g.querySelector('[data-goal-out]').textContent = fmt(goal);
    g.querySelector('[data-left-out]').textContent = fmt(Math.max(0, goal - raised));
    g.querySelector('.progress').setAttribute('aria-valuenow', pct);
  });

  // Forms: sent in the background to the form service in each form's action.
  // Visitors always get a clear result; if sending fails or takes over 15 s they are told to email us.
  const MSG = {
    sending: ['Sending…', 'Envoi en cours…'],
    ok: ['Thank you! Your message was sent. We will get back to you soon.', 'Merci! Votre message a été envoyé. Nous vous répondrons bientôt.'],
    fail: ['Sorry, your message could not be sent. Please email us at info@canafgroup.org.', 'Désolé, votre message n’a pas pu être envoyé. Écrivez-nous à info@canafgroup.org.'],
  };
  document.querySelectorAll('form[data-form]').forEach(f => {
    const m = f.querySelector('.form-msg'), btn = f.querySelector('[type=submit]');
    const show = (k, cls) => { m.innerHTML = t(...MSG[k]); m.className = 'form-msg ' + (cls || ''); m.hidden = false; };
    f.addEventListener('submit', async e => {
      e.preventDefault();
      if (!f.action || /PASTE-/.test(f.innerHTML)) { show('fail', 'err'); m.focus(); return; }
      btn.disabled = true; show('sending');
      const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 15000);
      try {
        const r = await fetch(f.action, { method: 'POST', body: new FormData(f), headers: { Accept: 'application/json' }, signal: ctl.signal });
        const d = await r.json().catch(() => ({}));
        if (!r.ok || d.success === false || d.success === 'false') throw new Error(d.message || r.status);
        f.reset(); show('ok', 'ok');
      } catch (err) {
        show('fail', 'err');
      } finally {
        clearTimeout(timer); btn.disabled = false; m.focus();
      }
    });
  });
}
