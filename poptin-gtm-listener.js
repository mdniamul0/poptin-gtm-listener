/* Poptin listener by MD Niamul - mdniamul.com */
(function () {
  if (window.__mdnPoptinListener) return; // tag fired twice: keep one copy
  window.__mdnPoptinListener = true;

  var EVENT = 'poptin_popup';
  // Poptin's own DOM events. We listen to them instead of defining
  // poptinVisible / onpoptinSubmit / onpoptinClose, because Poptin only
  // installs its own onpoptinClose (which reports closes to your Poptin
  // dashboard) when no such function exists on the page.
  var ACTIONS = { poptinView: 'view', poptinSubmit: 'submit', poptinClose: 'close', couponCopy: 'coupon_copy' };
  var last = {};

  function isBot(id) {
    // Poptin's hidden honeypot field: people never fill it, bots do.
    // Poptin fires poptinSubmit before it checks this field itself.
    var hp = document.querySelector('[data-poptin-id="' + id + '"] input[name="poptin_field_company_website"]');
    return !!(hp && hp.value);
  }

  Object.keys(ACTIONS).forEach(function (name) {
    document.addEventListener(name, function (e) {
      try {
        var d = (e && e.detail) || {};
        var id = d.poptin_id ? String(d.poptin_id) : '';
        if (!id) return;
        var action = ACTIONS[name];
        if (action === 'submit' && isBot(id)) return;
        var key = action + '|' + id, now = new Date().getTime();
        if (last[key] && now - last[key] < 1000) return; // same action twice in a row
        last[key] = now;
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          event: EVENT,
          popup_action: action,
          poptin_id: id,
          poptin_name: d.poptin_name || '',
          poptin_type: d.poptin_type || '',
          page_path: location.pathname
        });
      } catch (err) {}
    }, false);
  });
})();
