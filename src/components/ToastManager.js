export class ToastManager {
  constructor({ feedback } = {}) {
    this.feedback = feedback;
    this.container = document.createElement('div');
    this.container.className = 'toast-region';
    this.container.setAttribute('role', 'status');
    this.container.setAttribute('aria-live', 'polite');
    this.container.setAttribute('aria-atomic', 'true');
    this.toasts = new Set();
  }

  show({ title, message, icon = '✨', type = 'info', duration = 4200 }) {
    const toast = document.createElement('article');
    toast.className = `toast${type && type !== 'info' ? ` toast--${type}` : ''}`;
    toast.setAttribute('role', 'alert');

    const iconEl = document.createElement('div');
    iconEl.className = 'toast__icon';
    iconEl.textContent = icon;

    const content = document.createElement('div');
    content.className = 'toast__content';

    const titleEl = document.createElement('span');
    titleEl.className = 'toast__title';
    titleEl.textContent = title;

    const messageEl = document.createElement('span');
    messageEl.className = 'toast__message';
    messageEl.textContent = message;

    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'toast__close';
    close.setAttribute('aria-label', 'Dismiss notification');
    close.textContent = '×';
    close.addEventListener('click', () => {
      this.dismiss(toast);
    });

    content.append(titleEl, messageEl);
    toast.append(iconEl, content, close);
    this.container.appendChild(toast);

    const timeoutId = window.setTimeout(() => {
      this.dismiss(toast);
    }, duration);

    toast.dataset.timeoutId = String(timeoutId);
    this.toasts.add(toast);

    this.feedback?.play('toast');

    return toast;
  }

  dismiss(toast) {
    if (!this.toasts.has(toast)) {
      return;
    }

    const timeoutId = Number(toast.dataset.timeoutId);
    if (timeoutId) {
      window.clearTimeout(timeoutId);
    }

    toast.classList.add('toast--closing');
    toast.style.transition = 'opacity 180ms ease, transform 180ms ease';
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(-6px)';

    window.setTimeout(() => {
      toast.remove();
      this.toasts.delete(toast);
    }, 200);
  }
}
