(() => {
  const dialog = document.querySelector('.image-viewer');
  if (!dialog) return;

  const dialogImage = dialog.querySelector('img');
  const dialogCaption = dialog.querySelector('p');
  const closeButton = dialog.querySelector('.viewer-close');

  const openImage = (image) => {
    dialogImage.src = image.src;
    dialogImage.alt = image.alt || 'Enlarged project image';
    const figure = image.closest('figure');
    const caption = figure?.querySelector('figcaption')?.textContent || '';
    dialogCaption.textContent = caption;
    dialog.showModal();
  };

  document.querySelectorAll('[data-zoom]').forEach((image) => {
    image.addEventListener('click', () => openImage(image));
    image.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openImage(image);
      }
    });
  });

  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
})();
