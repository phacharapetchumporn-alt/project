/* What U Wear ? — Shared UI Helpers (Toasts, Modals, Nav, Drawers) */
(function () {
  window.WUW = window.WUW || {};

  function getToastContainer() {
    let el = document.querySelector('.toast-container');
    if (!el) {
      el = document.createElement('div');
      el.className = 'toast-container';
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    return el;
  }

  function toast(message, type) {
    const kind = type || 'info';
    const iconMap = {
      success: 'fa-check-circle',
      error: 'fa-circle-exclamation',
      info: 'fa-sparkles'
    };
    const fallbackIcon = kind === 'success' ? 'fa-check-circle' : kind === 'error' ? 'fa-circle-exclamation' : 'fa-circle-info';
    const container = getToastContainer();
    const item = document.createElement('div');
    item.className = 'toast toast-' + kind;
    const icon = document.createElement('i');
    icon.className = 'fas ' + (iconMap[kind] && kind !== 'info' ? iconMap[kind] : fallbackIcon);
    const text = document.createElement('span');
    text.textContent = message;
    item.appendChild(icon);
    item.appendChild(text);
    container.appendChild(item);

    setTimeout(() => {
      item.classList.add('toast-leaving');
      setTimeout(() => item.remove(), 220);
    }, 3200);
  }

  function openModal(options) {
    const backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');

    const panel = document.createElement('div');
    panel.className = 'modal-panel';

    const header = document.createElement('div');
    header.className = 'modal-header';
    const title = document.createElement('h3');
    title.textContent = options.title || '';
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'modal-close';
    closeBtn.setAttribute('aria-label', 'Close');
    closeBtn.innerHTML = '<i class="fas fa-times"></i>';
    header.appendChild(title);
    header.appendChild(closeBtn);

    const body = document.createElement('div');
    body.className = 'modal-body';
    if (options.bodyEl) {
      body.appendChild(options.bodyEl);
    } else if (options.message) {
      const p = document.createElement('p');
      p.textContent = options.message;
      body.appendChild(p);
    }

    panel.appendChild(header);
    panel.appendChild(body);

    function close() {
      backdrop.remove();
      document.removeEventListener('keydown', onKey);
    }

    function onKey(e) {
      if (e.key === 'Escape') close();
    }

    if (options.actions && options.actions.length) {
      const footer = document.createElement('div');
      footer.className = 'modal-footer';
      options.actions.forEach((act) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'btn ' + (act.className || 'btn-secondary');
        b.textContent = act.label;
        b.addEventListener('click', () => {
          if (act.onClick) act.onClick(close);
          else close();
        });
        footer.appendChild(b);
      });
      panel.appendChild(footer);
    }

    closeBtn.addEventListener('click', close);
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) close();
    });
    document.addEventListener('keydown', onKey);

    backdrop.appendChild(panel);
    document.body.appendChild(backdrop);
    return { close };
  }

  function confirmDialog(title, message, confirmLabel) {
    return new Promise((resolve) => {
      openModal({
        title,
        message,
        actions: [
          {
            label: 'ยกเลิก',
            className: 'btn-secondary',
            onClick: (close) => {
              close();
              resolve(false);
            }
          },
          {
            label: confirmLabel || 'ยืนยัน',
            className: 'btn-danger',
            onClick: (close) => {
              close();
              resolve(true);
            }
          }
        ]
      });
    });
  }

  function initPasswordToggles() {
    document.querySelectorAll('[data-toggle-password]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-toggle-password');
        const input = document.getElementById(targetId);
        if (!input) return;
        const isPassword = input.type === 'password';
        input.type = isPassword ? 'text' : 'password';
        const icon = btn.querySelector('i');
        if (icon) {
          icon.className = isPassword ? 'fas fa-eye-slash' : 'fas fa-eye';
        }
      });
    });
  }

  function initPublicHeader() {
    const burger = document.querySelector('[data-menu-toggle]');
    const nav = document.querySelector('.site-nav');
    if (burger && nav) {
      burger.addEventListener('click', () => {
        nav.classList.toggle('open');
      });
    }

    // Update Auth CTA dynamically based on session state
    const authSlot = document.querySelector('[data-auth-link]');
    if (authSlot && window.WUW.auth) {
      const user = window.WUW.auth.getCurrentUser();
      const dashHref = authSlot.getAttribute('data-dashboard-href') || 'dashboard/dashboard.html';
      const loginHref = authSlot.getAttribute('data-login-href') || 'form-login.html';
      if (user) {
        authSlot.setAttribute('href', dashHref);
        authSlot.innerHTML = '<i class="fas fa-user-circle"></i> <span class="btn-label-desktop">Dashboard</span>';
      } else {
        authSlot.setAttribute('href', loginHref);
        authSlot.innerHTML = '<i class="fas fa-right-to-bracket"></i> <span class="btn-label-desktop">Sign In</span>';
      }
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initPasswordToggles();
    initPublicHeader();
  });

  window.WUW.ui = {
    toast,
    openModal,
    confirmDialog,
    initPasswordToggles,
    initPublicHeader
  };
})();
