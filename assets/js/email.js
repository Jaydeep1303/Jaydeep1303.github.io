// A mailto: link does nothing for visitors without a mail app, so offer a choice instead.
// Without this file the links still work as ordinary mailto: links.
(() => {
  const links = document.querySelectorAll('a[href^="mailto:"]');
  if (!links.length || !window.HTMLDialogElement) return;
  const address = links[0].getAttribute('href').slice(7);

  const box = document.createElement('dialog');
  box.className = 'mailbox';
  box.setAttribute('aria-labelledby', 'mailbox-title');
  box.innerHTML = `
    <h2 id="mailbox-title">Email Jaydeep</h2>
    <p>${address}</p>
    <a class="mail-gmail" target="_blank" rel="noopener"
       href="https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(address)}">Write in Gmail</a>
    <a class="mail-app" href="mailto:${address}">Open my mail app</a>
    <button type="button" class="mail-copy">Copy address</button>
    <button type="button" class="mail-close">Close</button>`;
  document.body.append(box);

  const copy = box.querySelector('.mail-copy');
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(address);
      copy.textContent = 'Address copied';
    } catch {
      getSelection().selectAllChildren(box.querySelector('p'));
      copy.textContent = 'Address selected, press copy';
    }
  });
  box.querySelector('.mail-close').addEventListener('click', () => box.close());
  box.querySelectorAll('a').forEach(a => a.addEventListener('click', () => box.close()));
  box.addEventListener('click', e => { if (e.target === box) box.close(); });

  links.forEach(link => link.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    copy.textContent = 'Copy address';
    box.showModal();
  }));
})();
