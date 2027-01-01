const LEAD_ENDPOINT = 'https://lead-relay.leestygpt.workers.dev/lead/HD3SLN6F5L';

// Add the label of the published link, never raw visitor parameters.
function withChecklistSource(lead) {
  if (typeof URLSearchParams !== 'function') return lead;
  const params = new URLSearchParams(location.search);
  const one = key => params.getAll(key).length === 1 ? params.get(key) : '';
  if (one('utm_campaign') !== 'start27') return lead;
  const labels = new Map([
    ["max_1/channel", "MAX · Репетиторы · Ищу репетитора · мамы ЕГЭ · ОГЭ"],
    ["max_2/channel", "MAX · Мам, нам задали · Родители школьников"],
    ["max_3/channel", "MAX · Про олимпиады: родителям школьников"],
    ["max_4/channel", "MAX · Родители Дети Школа"],
    ["max_5/channel", "MAX · Образовательная среда 2.0"],
    ["qr/offline", "QR-код"],
    ["vk/post", "ВКонтакте"],
    ["partner/referral", "Партнёр"],
    ["maps/profile", "Карты"],
    ["message/reply", "Личное сообщение"],
    ["checklist/referral", "Памятка без метки площадки"]
  ]);
  const channel = labels.get(one('utm_source') + '/' + one('utm_medium'));
  return channel ? { ...lead, 'Метка источника': channel } : lead;
}
const TG_LINK = 'https://t.me/Lydmilagoro';
(() => {
  const root = document.documentElement;
  root.classList.add('js');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const safe = fn => { try { fn(); } catch (e) { console.error(e); } };
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const NS = 'http://www.w3.org/2000/svg';
  const sv = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.append(e); return e; };
  const toForm = svc => {
    const s = $('#svc'); if (s && svc) s.value = svc;
    scrollTo({ top: $('#form').getBoundingClientRect().top + scrollY - 56, behavior: reduce ? 'auto' : 'smooth' });
  };

  const bar = $('#bar');
  const fb = () => bar.classList.toggle('show', scrollY > 30);
  addEventListener('scroll', fb, { passive: true }); fb();

  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const h = a.getAttribute('href'); if (h.length < 2) return;
    const t = $(h); if (!t) return;
    e.preventDefault();
    scrollTo({ top: t.getBoundingClientRect().top + scrollY - 56, behavior: reduce ? 'auto' : 'smooth' });
  }));

  // ===== hero: стол на пять мест =====
  safe(() => {
    const g = $('#seats'), cap = $('#seatCap'), fig = $('#table'), svg = $('svg', fig);
    const N = 5, cx = 220, cy = 228, rx = 178, ry = 128;
    for (let i = 0; i < N; i++) {
      const ang = -Math.PI / 2 + (i / N) * Math.PI * 2 + 0.31;
      const x = cx + rx * Math.cos(ang), y = cy + ry * Math.sin(ang);
      const free = i === 2;
      const s = sv('g', { class: 'seat ' + (free ? 'free' : 'taken'), transform: 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')' }, g);
      if (free) { sv('circle', { class: 'pulse', r: 36 }, s); s.setAttribute('tabindex', 0); s.setAttribute('role', 'button'); s.setAttribute('aria-label', 'Занять свободное место'); }
      sv('circle', { class: 'bd', r: 36 }, s);
      if (free) { const t = sv('text', { y: 7 }, s); t.textContent = '+'; }
      else { sv('circle', { class: 'hd', cx: 0, cy: -8, r: 9 }, s); sv('path', { class: 'hd', d: 'M-17 20a17 14 0 0 1 34 0z' }, s); }
    }
    const free = $('.seat.free', g);
    const take = () => {
      if (free.classList.contains('me')) return;
      free.classList.add('me');
      $$('.pulse', free).forEach(p => p.remove());
      sv('circle', { class: 'hd', cx: 0, cy: -8, r: 9 }, free); sv('path', { class: 'hd', d: 'M-17 20a17 14 0 0 1 34 0z' }, free);
      cap.textContent = 'Место занято вами. Осталось записаться';
      setTimeout(() => toForm('Пробное занятие (бесплатно)'), reduce ? 100 : 900);
    };
    free.addEventListener('click', take);
    free.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); take(); } });
    if (!reduce && matchMedia('(pointer:fine)').matches) {
      let tx = 0, ty = 0, cx0 = 0, cy0 = 0, raf = 0;
      const run = () => { cx0 += (tx - cx0) * .08; cy0 += (ty - cy0) * .08; svg.style.transform = 'rotateX(' + (cy0 * -8).toFixed(2) + 'deg) rotateY(' + (cx0 * 10).toFixed(2) + 'deg)'; raf = (Math.abs(tx - cx0) + Math.abs(ty - cy0) > .002) ? requestAnimationFrame(run) : 0; };
      addEventListener('pointermove', e => {
        const r = fig.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
        tx = clamp((e.clientX - (r.left + r.width / 2)) / innerWidth * 2, -1, 1); ty = clamp((e.clientY - (r.top + r.height / 2)) / innerHeight * 2, -1, 1);
        if (!raf) raf = requestAnimationFrame(run);
      }, { passive: true });
    }
  });

  // ===== scroll scene: проверка по критериям =====
  safe(() => {
    const stage = $('#stage'); if (!stage) return;
    const rows = $$('.ans'), steps = $$('#steps li'), scoreN = $('#scoreN');
    let last = -1;
    const apply = p => {
      let score = 0;
      rows.forEach((r, i) => {
        const w = 0.15 + 0.85 * clamp((p - 0.04) / 0.3 - i * 0.06);
        r.style.setProperty('--w', w.toFixed(3));
        const t = clamp((p - 0.42 - i * 0.12) / 0.1);
        r.style.setProperty('--t', t.toFixed(3));
        if (t > 0.98) score++;
      });
      scoreN.textContent = score;
      const st = p < 0.2 ? 0 : p < 0.42 ? 1 : p < 0.86 ? 2 : 3;
      if (st !== last) { last = st; steps.forEach((l, i) => l.classList.toggle('on', i === st)); }
    };
    if (reduce) { stage.classList.add('static'); apply(1); steps.forEach(l => l.classList.add('on')); return; }
    let tick = false;
    const upd = () => { tick = false; const r = stage.getBoundingClientRect(); apply(clamp(-r.top / Math.max(1, r.height - innerHeight))); };
    const on = () => { if (!tick) { tick = true; requestAnimationFrame(upd); } };
    addEventListener('scroll', on, { passive: true }); addEventListener('resize', on); upd();
  });

  // ===== group advantages =====
  safe(() => {
    const D = [
      ['Чёткая программа', 'Занятия строятся по продуманному плану, который охватывает все ключевые темы экзамена. Нет хаотичного повторения, материал осваивается последовательно.'],
      ['Регулярная практика', 'Вы регулярно решаете экзаменационные задания, набиваете руку и привыкаете к формату. Это же тренировка тайм-менеджмента: учитесь распределять время между блоками заданий.'],
      ['Коллективный разбор ошибок', 'Разбор работ в группе помогает увидеть типичные пробелы и понять, почему ответ не засчитывается. Это критически важно для роста результата.'],
      ['Здоровая конкуренция', 'Рядом люди с похожим уровнем подготовки, и это мотивирует работать усерднее. Ещё один плюс: объясняя тему другому, вы усваиваете её глубже.'],
      ['Навык аргументации', 'В дискуссиях и обсуждениях вы учитесь выстраивать логичные, обоснованные ответы. Это напрямую влияет на оценку за вторую часть экзамена.'],
      ['Психологический комфорт', 'В группе из пяти человек легче держать дисциплину и регулярность, а ещё можно обсуждать стратегии преодоления стресса, и тревожность перед экзаменом снижается.']
    ];
    const n = $('#gN'), t = $('#gT'), p = $('#gP'), box = $('.gr__panel');
    $$('[data-g]').forEach(b => b.addEventListener('click', () => {
      $$('[data-g]').forEach(o => o.setAttribute('aria-selected', o === b));
      const i = +b.dataset.g;
      n.textContent = '0' + (i + 1); t.textContent = D[i][0]; p.textContent = D[i][1];
      box.classList.remove('sw'); void box.offsetWidth; box.classList.add('sw');
    }));
  });

  // ===== price =====
  safe(() => {
    const M = {
      one: ['1 500', 'Занятие в мини-группе, 60 минут', 'Группа до пяти человек, онлайн в Zoom.', 1, 'Пробное занятие (бесплатно)'],
      month: ['12 000', 'Абонемент на месяц: 8 занятий', 'Восемь занятий по 60 минут в мини-группе, онлайн в Zoom.', 8, 'Абонемент на месяц (8 занятий)']
    };
    const num = $('#pNum'), t = $('#pTitle'), x = $('#pText'), g = $('#pDots');
    let svc = M.one[4], raf;
    const dots = n => {
      g.textContent = '';
      for (let i = 0; i < 8; i++) sv('circle', { cx: 20 + i * 60, cy: 15, r: 8, fill: i < n ? '#D8372B' : '#F6F2E9', stroke: i < n ? '#D8372B' : 'rgba(28,43,75,.3)', 'stroke-width': 2 }, g);
    };
    const fmt = v => Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    const set = k => {
      const prev = parseInt(num.textContent.replace(/\D/g, ''), 10), to = parseInt(M[k][0].replace(/\D/g, ''), 10);
      svc = M[k][4]; t.textContent = M[k][1]; x.textContent = M[k][2]; dots(M[k][3]);
      cancelAnimationFrame(raf);
      if (reduce) { num.textContent = fmt(to); return; }
      const t0 = performance.now();
      const f = n => { const p = clamp((n - t0) / 700); num.textContent = fmt(prev + (to - prev) * (1 - Math.pow(1 - p, 3))); if (p < 1) raf = requestAnimationFrame(f); };
      raf = requestAnimationFrame(f);
    };
    $$('[data-m]').forEach(b => b.addEventListener('click', () => set(b.dataset.m)));
    $('#pBtn').addEventListener('click', e => { e.preventDefault(); toForm(svc === M.one[4] ? 'Пробное занятие (бесплатно)' : svc); });
    dots(1);
  });

  // ===== form =====
  const form = $('#leadForm');
  // Keep the draft in the page. Only the visitor can copy it into a chat.
  function clearContactDraft() {
    const draft = form.querySelector('[data-contact-draft]');
    if (draft) {
      draft.remove();
      form.querySelector('[role="status"]').textContent = '';
    }
  }

  function showContactDraft(feedback, text, destination) {
    clearContactDraft();
    feedback.textContent = 'Не удалось подтвердить отправку. Данные остались в форме. Можно написать в Telegram.';
    const add = (tag, content, parent) => {
      const node = document.createElement(tag);
      node.textContent = content;
      parent.append(node);
      return node;
    };
    const panel = document.createElement('div');
    panel.dataset.contactDraft = '';
    panel.style.cssText = 'display:grid;grid-template-columns:minmax(0,1fr);gap:10px;min-width:0;max-width:100%;font-size:16px;line-height:1.45;overflow-wrap:anywhere';
    const caption = add('label', 'Сообщение для Людмилы', panel);
    caption.htmlFor = 'contactDraftText';
    const editor = add('textarea', '', panel);
    editor.id = caption.htmlFor;
    editor.rows = 5;
    editor.autocomplete = 'off';
    editor.style.cssText = 'display:block;width:100%;min-width:0;max-width:100%;box-sizing:border-box;resize:vertical;font:inherit;line-height:1.45;min-height:8em;text-transform:none';
    editor.value = text;
    const actions = add('div', '', panel);
    actions.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px 16px;align-items:center';
    const copy = add('button', 'Скопировать текст', actions);
    copy.type = 'button';
    copy.style.cssText = 'font:inherit;font-weight:600;background:transparent;color:inherit;border:1px solid currentColor;border-radius:8px;min-height:44px;min-width:0;max-width:100%;padding:8px 14px;cursor:pointer;white-space:normal';
    const chat = (address, title) => {
      const link = add('a', title, actions);
      link.href = address;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.style.cssText = 'display:inline-flex;align-items:center;min-height:44px;max-width:100%;color:inherit;text-decoration:underline;text-underline-offset:3px;white-space:normal';
    };
    chat(destination, 'Открыть Telegram');
    const hint = add('span', '', panel);
    hint.setAttribute('role', 'status');
    const beforeCopy = 'Проверьте текст, скопируйте его и вставьте в чат. Сообщение отправляете вы.';
    hint.textContent = beforeCopy;
    editor.addEventListener('input', () => { hint.textContent = beforeCopy; });
    copy.addEventListener('click', async () => {
      const current = editor.value.trim();
      if (!current) {
        hint.textContent = 'Введите сообщение для копирования.';
        editor.focus();
        return;
      }
      try {
        await navigator.clipboard.writeText(current);
        if (editor.value.trim() === current) hint.textContent = 'Текст скопирован. Откройте Telegram и вставьте его в чат.';
      } catch {
        editor.focus();
        editor.select();
        hint.textContent = 'Текст выделен. Выберите «Копировать» и вставьте его в чат.';
      }
    });
    feedback.after(panel);
  }

  if (form) {
    form.addEventListener('reset', clearContactDraft);
    form.addEventListener('input', e => {
      if (!e.target.closest('[data-contact-draft]')) clearContactDraft();
    });
  }


  form && form.addEventListener('submit', async e => {
    e.preventDefault();
    clearContactDraft();
    {
      const fields = e.currentTarget.elements;
      if (fields._gotcha.value || e.currentTarget.querySelector('button[type="submit"]').disabled) return;
      const feedback = document.getElementById('msg');
      const contactField = fields.contact;
      const value = contactField.value.trim();
      const digits = value.replace(/\D/g, '');
      const phone = /^\+?[\d\s().–—-]+$/.test(value) && digits.length >= 8 && digits.length <= 15
        && (!/^\+7/.test(value) || digits.length === 11);
      const handle = /[\p{L}]/u.test(value) && value.length >= 3 && !/^(?:https?:\/\/)?t\.me\/?$/i.test(value);
      if (!fields.name.value.trim()) {
        feedback.textContent = 'Укажите, как к вам обращаться.';
        fields.name.focus();
        return;
      }
      if (!phone && !handle) {
        feedback.textContent = 'Укажите полный номер телефона или ник в Telegram.';
        contactField.focus();
        return;
      }
    }
    const btn = form.querySelector('button[type="submit"]'), orig = btn.textContent, msg = $('#msg');
    const payload = {}; new FormData(form).forEach((v, k) => { payload[k] = v; });
    if (payload._gotcha) return;
    msg.textContent = '';
    if (!payload.name.trim() || !payload.contact.trim()) { msg.textContent = 'Укажите имя и телефон или Telegram.'; return; }
    if (!form.consent.checked) { msg.textContent = 'Отметьте согласие на обработку персональных данных.'; return; }
    const chatDraft = ['Здравствуйте! Хочу узнать о занятиях по обществознанию.', payload.service].concat(payload.comment).filter(Boolean).join('\n');
    payload.phone = payload.contact;
    payload.comment = 'Услуга: ' + payload.service + (payload.comment ? '. ' + payload.comment : '');
    delete payload.consent;
    btn.disabled = true; btn.textContent = 'Отправляем...';
    const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), 8000);
    try {
      const r = await fetch(LEAD_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(withChecklistSource(payload)), signal: ctrl.signal });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const receipt = await r.json();
      if (!receipt || receipt.ok !== true) throw new Error('No delivery confirmation');
      msg.textContent = 'Заявка отправлена. Скоро свяжемся.'; form.reset();
    } catch (err) {
      showContactDraft(msg, chatDraft, TG_LINK);
    } finally {
      clearTimeout(timer); btn.disabled = false; btn.textContent = orig;
    }
  });
})();
