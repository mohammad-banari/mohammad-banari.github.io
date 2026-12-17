'use strict';

// The link still opens the full image when scripting is unavailable.
const figureDialog = document.querySelector('#figure-dialog');
if (figureDialog && typeof figureDialog.showModal === 'function') {
  const title = document.querySelector('#figure-dialog-title');
  const content = document.querySelector('#figure-dialog-image');
  const close = document.querySelector('#figure-dialog-close');
  let trigger = null;

  document.querySelectorAll('a[data-figure]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
          event.ctrlKey || event.shiftKey || event.altKey || figureDialog.open) return;
      const preview = link.closest('figure')?.querySelector('img');
      if (!preview) return;
      event.preventDefault();
      trigger = link;
      title.textContent = link.dataset.figure;
      const image = new Image();
      image.src = link.href;
      image.alt = preview.alt;
      const fullSize = document.createElement('a');
      fullSize.href = link.href;
      fullSize.className = 'text-link';
      fullSize.textContent = 'Open full-size image';
      content.replaceChildren(image, fullSize);
      figureDialog.showModal();
    });
  });
  close.addEventListener('click', () => figureDialog.close());
  figureDialog.addEventListener('close', () => {
    content.replaceChildren();
    trigger?.focus();
    trigger = null;
  });
}
