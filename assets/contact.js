(() => {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const name = form.elements.namedItem('name');
  const email = form.elements.namedItem('email');
  const message = form.elements.namedItem('message');
  const submit = form.querySelector('button[type="submit"]');
  const draftOptions = document.getElementById('draft-options');
  const draftLink = document.getElementById('draft-link');
  const copy = document.getElementById('copy-draft');
  const feedback = document.getElementById('contact-feedback');
  const recipient = form.getAttribute('action');
  const subject = 'Portfolio enquiry';
  let draftText = '';

  for (const field of [name, email, message]) {
    field.addEventListener('input', () => {
      field.setCustomValidity('');
      feedback.textContent = '';
      draftOptions.hidden = true;
    });
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    name.setCustomValidity(name.value.trim() ? '' : 'Please enter your name.');
    message.setCustomValidity(message.value.trim() ? '' : 'Please enter a message.');
    if (!form.reportValidity()) return;

    draftText = [
      message.value.trim(),
      '',
      `From: ${name.value.trim()} <${email.value.trim()}>`
    ].join('\n').replace(/\r?\n/g, '\r\n');
    draftLink.href = `${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(draftText)}`;
    feedback.textContent = 'Send the draft from your email app. If nothing opened, copy the draft text into your preferred email service.';
    draftOptions.hidden = false;
    draftLink.click();
  });

  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(draftText);
      feedback.textContent = 'Draft text copied. Paste it into a new email to Mohammad.';
    } catch {
      message.focus();
      message.select();
      feedback.textContent = 'Automatic copying isn’t available. You can copy the selected message into a new email.';
    }
  });

  submit.disabled = false;
})();
