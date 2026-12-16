if (window.parent !== window) {
  const viewerKeys = new Set([
    'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' ', 'PageUp', 'PageDown',
    'Home', 'End', 'Backspace', 'g', 'G', 'f', 'F', 'Escape',
  ]);

  window.addEventListener('keydown', (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey || !viewerKeys.has(event.key)) return;
    event.preventDefault();
    window.parent.postMessage({ otSlideKey: event.key }, '*');
  });
}
