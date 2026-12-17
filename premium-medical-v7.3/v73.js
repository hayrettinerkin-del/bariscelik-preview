(() => {
  const dialog = document.querySelector('#certificate-dialog');
  const trigger = document.querySelector('.certificate-trigger');
  const close = document.querySelector('.dialog-close');
  if (!dialog || !trigger || !close) return;
  let returnFocus = trigger;
  trigger.addEventListener('click', () => { returnFocus = document.activeElement; dialog.showModal(); close.focus(); });
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => returnFocus?.focus());
})();
