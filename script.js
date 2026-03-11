const SERVER_PANEL_URL = 'http://infinitycraft.serveminecraft.net:8443/';
const VALID_USER = 'procopio';
const VALID_PASS = '@Kadett00';

function toggleModal(show) {
  const modal = document.getElementById('login-modal');
  if (modal) {
    modal.classList.toggle('active', show);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const panelBtn = document.getElementById('server-panel-btn');
  const closeBtn = document.getElementById('login-close');
  const loginForm = document.getElementById('login-form');
  const feedback = document.getElementById('login-feedback');
  const copyBtn = document.querySelector('[data-copy-ip]');
  const discordButtons = document.querySelectorAll('[data-discord-link]');
  const nav = document.querySelector('nav');

  panelBtn?.addEventListener('click', () => toggleModal(true));
  closeBtn?.addEventListener('click', () => toggleModal(false));

  loginForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(loginForm);
    const user = String(formData.get('username')).trim();
    const pass = String(formData.get('password')).trim();

    if (user === VALID_USER && pass === VALID_PASS) {
      if (feedback) {
        feedback.textContent = 'Login confirmado, redirecionando...';
        feedback.classList.remove('login-error');
      }
      setTimeout(() => {
        window.location.href = SERVER_PANEL_URL;
      }, 400);
    } else if (feedback) {
      feedback.textContent = 'Usuário ou senha incorretos';
      feedback.classList.add('login-error');
    }
  });

  copyBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('http://infinitycraft.serveminecraft.net:25565');
      copyBtn.textContent = 'Copiado!';
      setTimeout(() => {
        copyBtn.textContent = 'Copiar IP';
      }, 1500);
    } catch (error) {
      console.error('Clipboard fail', error);
      copyBtn.textContent = 'Erro ao copiar';
    }
  });

  discordButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const link = button.getAttribute('data-discord-link');
      if (link) {
        window.open(link, '_blank', 'noopener');
      }
    });
  });

  const toggleNavShadow = () => {
    if (!nav) return;
    nav.classList.toggle('nav-shadow', window.scrollY > 6);
  };
  window.addEventListener('scroll', toggleNavShadow);
  toggleNavShadow();

  const modal = document.getElementById('login-modal');
  modal?.addEventListener('click', (event) => {
    if (event.target === modal) {
      toggleModal(false);
    }
  });
});

