/* Counts contact clicks, downloads and outbound links as GoatCounter events.
   Sends only a fixed label, a file name or a site name: never an address, a message or form content. */
(function () {
  function send(name) {
    if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: name, title: name, event: true });
  }
  function onClick(ev) {
    if (ev.type === 'auxclick' && ev.button !== 1) return;
    var a = ev.target.closest && ev.target.closest('a[href]');
    if (!a) return;
    if (a.protocol === 'mailto:') return send('contact-email');
    if (a.protocol === 'tel:') return send('contact-phone');
    if (!/^https?:$/.test(a.protocol)) return;
    if (/\.pdf$/i.test(a.pathname)) return send('download-' + a.pathname.split('/').pop());
    if (a.hostname !== location.hostname) send('outbound-' + a.hostname.replace(/^www\./, ''));
  }
  document.addEventListener('click', onClick, true);
  document.addEventListener('auxclick', onClick, true);
  document.addEventListener('submit', function (ev) {
    if (ev.target.matches('form.contact')) send('contact-form');
  }, true);
})();
