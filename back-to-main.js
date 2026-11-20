(() => {
  const currentFile = window.location.pathname.split('/').pop() || 'index.html';
  const mainPage = new URL('./index.html', window.location.href).href;

  // Keep the button and learning tools off the course navigator itself.
  if (currentFile === 'index.html') return;

  // Inject the shared learner journal on every lesson, so the very large
  // lesson documents do not need duplicate copies of the same interface.
  if (!document.querySelector('[data-empower-learner-tools]')) {
    const tools = document.createElement('script');
    tools.src = new URL('./learner-tools.js', window.location.href).href;
    tools.defer = true;
    tools.dataset.empowerLearnerTools = '';
    document.head.appendChild(tools);
  }

  if (document.querySelector('[data-back-to-main]')) return;

  const style = document.createElement('style');
  style.textContent = `
    .back-to-main {
      position: fixed;
      top: 14px;
      right: 14px;
      z-index: 10000;
      display: inline-flex;
      align-items: center;
      gap: .35rem;
      padding: .55rem .85rem;
      border: 1px solid rgba(255,255,255,.2);
      border-radius: 999px;
      background: linear-gradient(135deg, #183b56, #20869a);
      color: #fff;
      font: 700 .8rem/1.2 -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      text-decoration: none;
      box-shadow: 0 5px 16px rgba(15, 42, 59, .24);
      transition: transform .18s ease, box-shadow .18s ease;
    }
    .back-to-main:hover { transform: translateY(-1px); box-shadow: 0 8px 20px rgba(15, 42, 59, .28); }
    @media (max-width: 820px) {
      .back-to-main { top: 10px; right: 10px; font-size: .72rem; }
    }
  `;
  document.head.appendChild(style);

  const link = document.createElement('a');
  link.href = mainPage;
  link.className = 'back-to-main';
  link.dataset.backToMain = '';
  link.textContent = '← Course home';
  link.setAttribute('aria-label', 'Go back to course home');
  document.body.appendChild(link);
})();
