(() => {
  const toast = document.querySelector('.toast');
  const bib = document.querySelector('#bibtex');
  let toastTimer;
  function announce(message) {
    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add('show');
    toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2600);
  }
  document.querySelectorAll('[data-copy="bibtex"]').forEach((button) => {
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(bib.textContent.trim());
        announce('BibTeX copied');
      } catch {
        const range = document.createRange();
        range.selectNodeContents(bib);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        bib.focus();
        announce('Citation selected. Press Ctrl+C or ⌘C to copy.');
      }
    });
  });
  const dialog = document.querySelector('.image-dialog');
  if (typeof dialog.showModal !== 'function') return;
  const expanded = dialog.querySelector('.expanded-figure');
  const caption = dialog.querySelector('.expanded-caption');
  let figureRequest = 0;
  document.querySelectorAll('[data-zoom]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const source = link.querySelector('img');
      const request = ++figureRequest;
      expanded.src = source.currentSrc || source.src;
      expanded.alt = source.alt;
      caption.textContent = link.closest('figure').querySelector('figcaption').textContent;
      dialog.showModal();
      const original = new Image();
      original.onload = () => {
        if (dialog.open && request === figureRequest) expanded.src = original.src;
      };
      original.src = link.href;
    });
  });
  dialog.querySelector('[data-close-figure]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    const box = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom)) dialog.close();
  });
})();
