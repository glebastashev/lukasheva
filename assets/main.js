/* ============================================
   DARYA LUKASHEVA — Shared JavaScript
   ============================================ */

/* ── Booking Modal ──────────────────────────
   Injected once into every page via JS.
   Triggered by any [data-modal-open] or
   .header .btn--primary "Записаться" button.
   ─────────────────────────────────────────── */
(function injectModal() {
  const MODAL_HTML = `
  <div class="modal-backdrop" id="bookingModal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
    <div class="modal-box">
      <button class="modal-close" id="modalClose" aria-label="Закрыть">✕</button>

      <!-- Header -->
      <div class="modal-header">
        <span class="section-label">Запись на консультацию</span>
        <h2 id="modalTitle">Записаться к Дарье Лукашевой</h2>
      </div>

      <!-- Success state -->
      <div class="modal-success" id="modalSuccess">
        <div class="modal-success__icon">✅</div>
        <h3>Заявка принята!</h3>
        <p>Дарья свяжется с вами в ближайшее время.<br>Обычно отвечаем в течение 1–2 часов.</p>
      </div>

      <!-- Form -->
      <div class="modal-form-content" id="modalFormContent">
        <form class="capture-form" id="modalForm">
          <div class="form-row" style="display:flex;flex-direction:column;gap:16px;">

            <!-- Имя -->
            <div class="form-group">
              <label>Ваше имя</label>
              <input type="text" class="form-input" name="name" placeholder="Как вас зовут?" required />
            </div>

            <!-- Телефон -->
            <div class="form-group">
              <label>Телефон или мессенджер</label>
              <input type="tel" class="form-input" name="phone" placeholder="+7 (___) ___-__-__" required />
            </div>

            <!-- Формат услуги -->
            <div class="form-group">
              <label>Формат услуги</label>
              <select class="form-input" name="service" id="modalServiceSelect" required>
                <option value="">Выберите вариант</option>
                <option value="sport">Спорт. пары и соло 5+ лет</option>
                <option value="online">Онлайн-программа / разбор видео</option>
                <option value="choreo">Постановка танца / хореография</option>
                <option value="coach">Для тренеров</option>
                <option value="other">Другой запрос</option>
              </select>
            </div>

            <!-- Условные поля (только для "спортивные пары и соло") -->
            <div class="modal-conditional" id="modalSportFields">
              <div class="form-group" style="margin-bottom:16px;">
                <label>Возраст обучающегося</label>
                <input type="text" class="form-input" name="age" placeholder="Например: 8 лет или 25 лет" />
              </div>
              <div class="form-group" style="margin-bottom:16px;">
                <label>Опыт в танцевальном спорте</label>
                <select class="form-input" name="experience">
                  <option value="">Выберите опыт</option>
                  <option value="no">Нет опыта — начинаем с нуля</option>
                  <option value="1y">До 1 года</option>
                  <option value="1-3y">1–3 года</option>
                  <option value="3-7y">3–7 лет</option>
                  <option value="7y+">Более 7 лет</option>
                </select>
              </div>
              <div class="form-group">
                <label>Направление</label>
                <select class="form-input" name="direction">
                  <option value="">Выберите направление</option>
                  <option value="standard">Европейская программа (Стандарт)</option>
                  <option value="latin">Латиноамериканская программа (Латина)</option>
                  <option value="both">Оба направления</option>
                  <option value="other-dir">Другое</option>
                </select>
              </div>
            </div>

            <!-- Описание запроса -->
            <div class="form-group">
              <label>Опишите ваш запрос <span style="opacity:.5;font-weight:400;">(опционально)</span></label>
              <textarea class="form-input" name="request" placeholder="Расскажите подробнее о вашей ситуации и целях..." rows="3" style="resize:vertical;"></textarea>
            </div>

            <!-- Submit -->
            <button type="submit" class="btn btn--primary w-full btn--lg" style="justify-content:center;">
              Записаться
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:16px;height:16px;"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </button>

            <p class="privacy" style="font-size:12px;color:var(--color-text-muted);text-align:center;margin-top:4px;">
              Отправляя заявку, вы соглашаетесь с <a href="#" style="color:var(--color-accent);">политикой конфиденциальности</a>
            </p>

          </div>
        </form>
      </div>
    </div>
  </div>`;

  document.body.insertAdjacentHTML('beforeend', MODAL_HTML);

  const SOON_MODAL_HTML = `
  <div class="modal-backdrop" id="soonModal" role="dialog" aria-modal="true" aria-labelledby="soonModalTitle">
    <div class="modal-box">
      <button class="modal-close" id="soonModalClose" aria-label="Закрыть">✕</button>

      <!-- Header -->
      <div class="modal-header">
        <span class="section-label">Скоро</span>
        <h2 id="soonModalTitle">Онлайн-программа</h2>
        <p style="color:var(--color-text-muted);font-size:15px;line-height:1.6;margin-top:8px;">Оставьте Ваш контакт, мы сообщим, когда будет готова онлайн программа с упражнениями.</p>
      </div>

      <!-- Success state -->
      <div class="modal-success" id="soonModalSuccess">
        <div class="modal-success__icon">✅</div>
        <h3>Контакт сохранен!</h3>
        <p>Мы обязательно свяжемся с вами, когда программа будет готова.</p>
      </div>

      <!-- Form -->
      <div class="modal-form-content" id="soonModalFormContent">
        <form class="capture-form" id="soonForm">
          <input type="hidden" name="service" value="Предзаказ: Онлайн-программа" />
          <div class="form-row" style="display:flex;flex-direction:column;gap:16px;">
            <div class="form-group">
              <label>Ваше имя</label>
              <input type="text" class="form-input" name="name" placeholder="Как вас зовут?" required />
            </div>
            <div class="form-group">
              <label>Телефон или мессенджер</label>
              <input type="tel" class="form-input" name="phone" placeholder="+7 (___) ___-__-__" required />
            </div>
            <button type="submit" class="btn btn--primary w-full btn--lg" style="justify-content:center;">
              Сообщить о запуске
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>`;
  document.body.insertAdjacentHTML('beforeend', SOON_MODAL_HTML);
})();

document.addEventListener('DOMContentLoaded', () => {

  // ── Modal logic ────────────────────────────
  const backdrop = document.getElementById('bookingModal');
  const closeBtn = document.getElementById('modalClose');
  const sportFields = document.getElementById('modalSportFields');
  const serviceSelect = document.getElementById('modalServiceSelect');
  const modalSuccess = document.getElementById('modalSuccess');
  const modalFormContent = document.getElementById('modalFormContent');

  function openModal() {
    backdrop.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    backdrop.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  // Trigger: header "Записаться" button + any [data-modal-open]
  document.querySelectorAll('.header .btn--primary, [data-modal-open]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  });

  // Close on button, backdrop click, Escape
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', (e) => { if (e.target === backdrop) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  // ── Soon Modal logic ─────────────────────────
  const soonBackdrop = document.getElementById('soonModal');
  const soonCloseBtn = document.getElementById('soonModalClose');

  function openSoonModal() {
    if (soonBackdrop) soonBackdrop.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeSoonModal() {
    if (soonBackdrop) soonBackdrop.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-soon-modal-open]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openSoonModal();
    });
  });

  if (soonCloseBtn) soonCloseBtn.addEventListener('click', closeSoonModal);
  if (soonBackdrop) soonBackdrop.addEventListener('click', (e) => { if (e.target === soonBackdrop) closeSoonModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeSoonModal(); });

  // Conditional fields: show when "sport" selected (for modal and all forms)
  document.querySelectorAll('.capture-form select').forEach(select => {
    const handleConditional = () => {
      const form = select.closest('form');
      if (!form) return;
      const condFields = form.querySelector('.modal-conditional');
      if (condFields) {
        const val = select.value;
        const text = select.options[select.selectedIndex]?.text || '';
        const isSport = val === 'sport' || text.includes('Спорт. пары и соло');
        condFields.classList.toggle('is-visible', Boolean(isSport));

        // Ensure inputs are only required if visible
        condFields.querySelectorAll('input, select').forEach(input => {
          if (isSport && (input.name === 'experience' || input.name === 'direction')) {
            // Optional logic: we can skip requiring them or require them
            // input.required = true;
          } else {
            input.required = false;
          }
        });
      }
    };
    select.addEventListener('change', handleConditional);
    // Initial state check
    handleConditional();
  });



  // ── Scroll animations ──────────────────────
  const animatedEls = document.querySelectorAll('[data-animate]');
  if (animatedEls.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    animatedEls.forEach(el => observer.observe(el));
  }

  // ── Header scroll effect ───────────────────
  const header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 60) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }, { passive: true });
  }

  // ── Mobile menu ────────────────────────────
  const burger = document.querySelector('.burger');
  const mobileMenu = document.querySelector('.mobile-menu');
  const mobileClose = document.querySelector('.mobile-menu__close');

  if (burger && mobileMenu) {
    burger.addEventListener('click', () => {
      mobileMenu.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  }
  if (mobileClose && mobileMenu) {
    mobileClose.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  }
  if (mobileMenu) {
    mobileMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // ── Blog category filter ───────────────────
  const filterBtns = document.querySelectorAll('.filter-btn');
  const articleCards = document.querySelectorAll('.article-card');
  if (filterBtns.length && articleCards.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        articleCards.forEach(card => {
          if (filter === 'all' || card.dataset.category === filter) {
            card.style.display = '';
            card.style.opacity = '0';
            setTimeout(() => { card.style.opacity = '1'; }, 10);
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // ── Counter animation ──────────────────────
  const counters = document.querySelectorAll('[data-counter]');
  if (counters.length) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.counter);
          const suffix = el.dataset.suffix || '';
          const prefix = el.dataset.prefix || '';
          let current = 0;
          const step = Math.ceil(target / 60);
          const timer = setInterval(() => {
            current += step;
            if (current >= target) {
              current = target;
              clearInterval(timer);
            }
            el.textContent = prefix + current + suffix;
          }, 20);
          counterObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(el => counterObserver.observe(el));
  }

  // ── Telegram Bot Integration ───────────────
  const TG_TOKEN = '8574930748:AAF9SQjRgIxlmjRkT64399BQ0SaRsimwzIo';
  const TG_CHAT_ID = '550687237';

  async function sendToTelegram(fields) {
    const lines = ['📋 <b>Новая заявка с сайта</b>\n'];
    fields.forEach(({ label, value }) => {
      if (value && value.trim()) {
        lines.push(`<b>${label}:</b> ${value.trim()}`);
      }
    });
    const text = lines.join('\n');
    const url = `https://api.telegram.org/bot${TG_TOKEN}/sendMessage`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: TG_CHAT_ID, text, parse_mode: 'HTML' })
    });
    if (!res.ok) throw new Error('TG error');
  }

  function showSuccess(form) {
    // Special case: modal form
    if (form.id === 'modalForm') {
      const formContent = document.getElementById('modalFormContent');
      const successPanel = document.getElementById('modalSuccess');
      if (formContent) formContent.classList.add('is-hidden');
      if (successPanel) successPanel.classList.add('is-visible');
      // Auto-close modal after 3s and reset
      setTimeout(() => {
        const backdrop = document.getElementById('bookingModal');
        if (backdrop) backdrop.classList.remove('is-open');
        document.body.style.overflow = '';
        setTimeout(() => {
          if (formContent) formContent.classList.remove('is-hidden');
          if (successPanel) successPanel.classList.remove('is-visible');
          form.reset();
          // reset conditional fields
          const sportFields = document.getElementById('modalSportFields');
          if (sportFields) sportFields.classList.remove('is-visible');
        }, 400);
      }, 3000);
      return;
    }
    // Special case: soon modal form
    if (form.id === 'soonForm') {
      const formContent = document.getElementById('soonModalFormContent');
      const successPanel = document.getElementById('soonModalSuccess');
      if (formContent) formContent.classList.add('is-hidden');
      if (successPanel) successPanel.classList.add('is-visible');
      // Auto-close modal after 3s and reset
      setTimeout(() => {
        const backdrop = document.getElementById('soonModal');
        if (backdrop) backdrop.classList.remove('is-open');
        document.body.style.overflow = '';
        setTimeout(() => {
          if (formContent) formContent.classList.remove('is-hidden');
          if (successPanel) successPanel.classList.remove('is-visible');
          form.reset();
        }, 400);
      }, 3000);
      return;
    }
    // Regular page forms: replace wrapper content
    const wrapper = form.closest('.capture-form-wrapper, .contact-form-block, .capture__form, .final-cta-form') || form.parentElement;
    wrapper.innerHTML = `
      <div style="text-align:center;padding:40px 20px;">
        <div style="font-size:56px;margin-bottom:16px;">✅</div>
        <h3 style="font-family:var(--font-heading);font-size:22px;text-transform:uppercase;margin-bottom:12px;">Заявка принята!</h3>
        <p style="color:var(--color-text-muted);font-size:15px;line-height:1.6;">Дарья свяжется с вами в ближайшее время.<br>Обычно отвечаем в течение 1–2 часов.</p>
      </div>`;
  }

  // ── Form submission ────────────────────────
  const forms = document.querySelectorAll('.capture-form');
  forms.forEach(form => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]') || form.querySelector('.btn');
      const origText = btn.innerHTML;
      btn.innerHTML = 'Отправляю...';
      btn.disabled = true;

      // Collect all inputs/selects/textareas
      const fields = [];
      form.querySelectorAll('input, select, textarea').forEach(el => {
        const label = el.closest('.form-group')?.querySelector('label')?.textContent
          || el.placeholder
          || el.name
          || el.type;
        const value = el.tagName === 'SELECT'
          ? el.options[el.selectedIndex]?.text
          : el.value;
        if (value && value !== 'Выберите вариант') {
          fields.push({ label, value });
        }
      });

      // Add page source
      fields.push({ label: 'Страница', value: window.location.pathname.split('/').pop() || 'index.html' });

      try {
        await sendToTelegram(fields);
        showSuccess(form);
      } catch (err) {
        btn.innerHTML = origText;
        btn.disabled = false;
        alert('Произошла ошибка при отправке. Позвоните нам: +7 (707) 762-82-63');
      }
    });
  });

  // ── Smooth scroll for anchor links ─────────
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});
