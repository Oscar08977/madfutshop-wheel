/* MadFutShop checkout upgrade v1 (light premium) - PREVIEW
   Cart + checkout restyle, clearer fields, progress bar, trust strip,
   sticky total bar on phones, express pay first, one-tap add-on.
   Load with: <script src="https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@<commit>/checkout.js" defer></script>
   To switch off: delete that one line in Ecwid. */
(function () {
  if (window.__mfcLoaded) return; window.__mfcLoaded = true;

  /* PREVIEW GATE: while true, only people who opened the site with ?mfcpreview=1 see the new checkout.
     (?mfcpreview=0 turns it off again.) Set to false to show it to everyone. */
  var PREVIEW_ONLY = true;
  try {
    var q = location.search.match(/[?&]mfcpreview=([01])/);
    if (q) { if (q[1] === '1') localStorage.setItem('mfc_preview', '1'); else localStorage.removeItem('mfc_preview'); }
    if (PREVIEW_ONLY && localStorage.getItem('mfc_preview') !== '1') return;
  } catch (e) { if (PREVIEW_ONLY) return; }

  var CFG = {
    addon: { id: 869011220, name: '50K Coins', price: 7.00, label: 'Add 50K Coins to your order', img: '' },
    trust: ['43,500+ orders', 'Same-day delivery', 'Secure checkout']
  };

  /* ---------------- styles ---------------- */
  var css = `
html.mfc-on { --mfc-ink:#14102b; --mfc-mut:#6b6684; --mfc-line:#ebe8f3; --mfc-bg:#f7f6fb; --mfc-pur:#7c3aed; --mfc-gold1:#ffcc4d; --mfc-gold2:#ff9f1a; --mfc-ok:#16a34a; --mfc-r:18px; }
html.mfc-on .ec-cart, html.mfc-on .ec-cart * { font-family: "Clash Display", system-ui, -apple-system, "Segoe UI", sans-serif !important; letter-spacing: 0 !important; }
html.mfc-on .ec-cart { color: var(--mfc-ink); }
html.mfc-on .ec-cart .ec-text-muted, html.mfc-on .ec-cart .ec-cart-step__body { color: var(--mfc-mut) !important; }

/* page titles */
html.mfc-on .ins-tile--product-browser .ins-tile__wrap { margin-top: 16px !important; }
html.mfc-on .ec-cart .ec-page-title { margin: 0 0 14px !important; }
html.mfc-on .ec-cart .ec-header-h1 { font-size: 28px !important; line-height: 1.1 !important; font-weight: 700 !important; }

/* progress bar */
html.mfc-on .ec-cart .mfc-progress { display: flex !important;align-items: center !important;gap: 6px !important;margin: 0 0 22px !important;padding: 12px 14px !important;background: var(--mfc-bg) !important;border: 1px solid var(--mfc-line) !important;border-radius: 16px !important;font-family: "Clash Display", system-ui, sans-serif !important; }
html.mfc-on .ec-cart .mfc-progress .mfc-st { display: flex !important;align-items: center !important;gap: 6px !important;font-size: 12px !important;font-weight: 600 !important;color: #a39fb8 !important;white-space: nowrap !important; }
html.mfc-on .ec-cart .mfc-progress .mfc-st i { width: 22px !important;height: 22px !important;border-radius: 50% !important;display: inline-flex !important;align-items: center !important;justify-content: center !important;font-style: normal !important;font-size: 11px !important;font-weight: 700 !important;background: #fff !important;border: 1.5px solid #d9d5e6 !important;color: #a39fb8 !important;flex-shrink: 0 !important; }
html.mfc-on .ec-cart .mfc-progress .mfc-st.on { color: var(--mfc-ink) !important; }
html.mfc-on .ec-cart .mfc-progress .mfc-st.on i { background: linear-gradient(135deg, var(--mfc-gold1), var(--mfc-gold2)) !important;border-color: transparent !important;color: #1a1033 !important; }
html.mfc-on .ec-cart .mfc-progress .mfc-st.done i { background: var(--mfc-ink) !important;border-color: var(--mfc-ink) !important;color: #fff !important; }
html.mfc-on .ec-cart .mfc-progress .mfc-st.done { color: var(--mfc-ink) !important; }
html.mfc-on .ec-cart .mfc-progress .mfc-ln { flex: 1 !important;height: 2px !important;min-width: 8px !important;border-radius: 2px !important;background: #e2deee !important; }
html.mfc-on .ec-cart .mfc-progress .mfc-ln.done { background: var(--mfc-ink) !important; }
@media (max-width: 400px) { .mfc-progress .mfc-st span { display: none; } .mfc-progress .mfc-st.on span { display: inline; } }

/* cards */
html.mfc-on .ec-cart .ec-cart__products,
html.mfc-on .ec-cart .ec-cart__summary,
html.mfc-on .ec-cart .ec-cart-step--current > .ec-cart-step__wrap,
html.mfc-on .ec-cart .ec-cart__credits-and-coupons {
  background: #fff; border: 1px solid var(--mfc-line) !important; border-radius: var(--mfc-r) !important; box-shadow: 0 10px 30px -18px rgba(26,16,51,.25);
}
html.mfc-on .ec-cart .ec-cart__products { padding: 6px 14px !important; margin-bottom: 14px !important; }
html.mfc-on .ec-cart .ec-cart-item { padding: 14px 0 !important; border-bottom: 1px solid var(--mfc-line) !important; margin: 0 !important; }
html.mfc-on .ec-cart .ec-cart-item:last-child, html.mfc-on .ec-cart .ec-cart-item--summary { border-bottom: 0 !important; }
html.mfc-on .ec-cart .ec-cart-item__picture { border-radius: 12px !important; overflow: hidden; }
html.mfc-on .ec-cart .ec-cart-item__image { border-radius: 12px; overflow: hidden; }
html.mfc-on .ec-cart .ec-cart-item__title { font-size: 15px !important; font-weight: 600 !important; line-height: 1.3 !important; color: var(--mfc-ink) !important; }
html.mfc-on .ec-cart .ec-cart-item__price, html.mfc-on .ec-cart .ec-cart-item__price-inner { font-weight: 700 !important; color: var(--mfc-ink) !important; }
html.mfc-on .ec-cart .ec-cart-item__count, html.mfc-on .ec-cart .ec-cart-item__count * { color: var(--mfc-mut) !important; font-size: 13px !important; }
html.mfc-on .ec-cart .ec-cart-item__control-inner { color: #b8b3cc !important; }
html.mfc-on .ec-cart .ec-cart-item__pills .ec-pill, html.mfc-on .ec-cart .ec-cart-item__pills > * { background: var(--mfc-bg) !important; border-radius: 8px !important; font-size: 12px !important; }

/* summary */
html.mfc-on .ec-cart .ec-cart__summary { width: 100%; border-collapse: separate !important; padding: 6px 16px !important; margin-bottom: 0 !important; }
html.mfc-on .ec-cart .ec-cart-summary__row td { padding-top: 10px !important; padding-bottom: 10px !important; }
html.mfc-on .ec-cart .ec-cart-summary__row--total td { font-size: 20px !important; font-weight: 700 !important; text-transform: none !important; }
html.mfc-on .ec-cart .ec-cart-summary__row--total .ec-cart-summary__title { font-size: 16px !important; }

/* trust strip */
html.mfc-on .ec-cart .mfc-trust { display: flex !important;flex-wrap: wrap !important;justify-content: center !important;gap: 6px 14px !important;margin: 12px 0 18px !important;font-family: "Clash Display", system-ui, sans-serif !important;font-size: 12px !important;font-weight: 600 !important;color: var(--mfc-mut) !important; }
html.mfc-on .ec-cart .mfc-trust span { display: inline-flex !important;align-items: center !important;gap: 5px !important; }
html.mfc-on .ec-cart .mfc-trust svg { width: 14px !important;height: 14px !important;color: var(--mfc-ok) !important;flex-shrink: 0 !important; }


/* coupon */
html.mfc-on .ec-cart .ec-cart__credits-and-coupons { padding: 14px 16px !important; margin: 0 0 18px !important; }
html.mfc-on .ec-cart .ec-cart__credits-and-coupons--title b { font-size: 14px !important; font-weight: 600 !important; }
html.mfc-on .ec-cart .ec-cart-coupon__text, html.mfc-on .ec-cart .ec-cart-coupon__text * { font-size: 14px !important; }
html.mfc-on .ec-cart .ec-link { color: var(--mfc-pur) !important; }

/* step cards */
html.mfc-on .ec-cart .ec-cart-step--current > .ec-cart-step__wrap { padding: 18px 16px !important; }
html.mfc-on .ec-cart .ec-cart-step--email.ec-cart-step--current { background: #fff; border: 1px solid var(--mfc-line); border-radius: var(--mfc-r); box-shadow: 0 10px 30px -18px rgba(26,16,51,.25); padding: 18px 16px !important; }
html.mfc-on .ec-cart .ec-cart-step--email.ec-cart-step--current .ec-cart__credits-and-coupons { box-shadow: none; background: var(--mfc-bg); }
html.mfc-on .ec-cart .ec-cart-step__title.ec-header-h4 { font-size: 20px !important; font-weight: 700 !important; }

/* field labels */
html.mfc-on .ec-cart .ec-cart-email__text,
html.mfc-on .ec-cart .ec-form__title { font-size: 14px !important; font-weight: 600 !important; color: var(--mfc-ink) !important; margin: 0 0 8px !important; line-height: 1.3 !important; }
html.mfc-on .ec-cart .mfc-help { display: block !important;font-size: 12px !important;font-weight: 500 !important;color: var(--mfc-mut) !important;margin: -4px 0 8px !important;font-family: "Clash Display", system-ui, sans-serif !important; }

/* inputs */
html.mfc-on .ec-cart .form-control:not(.form-control--button):not(.form-control--checkbox):not(.form-control--radio):not(.form-control--select-inline) input.form-control__text,
html.mfc-on .ec-store .ec-cart input.form-control__text[type],
html.mfc-on .ec-cart select.form-control__select {
  height: 52px !important; border-radius: 14px !important; border: 1.5px solid #e2deee !important; background: #fff !important; font-size: 16px !important; color: var(--mfc-ink) !important; padding: 0 44px 0 16px !important; box-shadow: none !important; transition: border-color .15s, box-shadow .15s;
}
html.mfc-on .ec-cart input.form-control__text:focus { border-color: var(--mfc-pur) !important; box-shadow: 0 0 0 4px rgba(124,58,237,.12) !important; outline: none !important; }
html.mfc-on .ec-cart .form-control__placeholder, html.mfc-on .ec-cart .form-control__placeholder-inner { color: #a7a2bb !important; font-size: 15px !important; left: 16px !important; }
html.mfc-on .ec-cart .form-control.mfc-valid input.form-control__text { border-color: var(--mfc-ok) !important; background: #fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2316a34a' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 12.5l4.5 4.5L19 7.5'/%3E%3C/svg%3E") no-repeat right 14px center / 20px !important; }
html.mfc-on .ec-cart .form-control.mfc-invalid input.form-control__text { border-color: #ef4444 !important; }
html.mfc-on .ec-cart .mfc-err { display: block !important;font-size: 12px !important;color: #dc2626 !important;margin-top: 6px !important;font-family: "Clash Display", system-ui, sans-serif !important; }

/* checkboxes */
html.mfc-on .ec-cart .ec-cart__agreement { margin: 16px 0 6px !important; }
html.mfc-on .ec-cart .form-control--checkbox { display: flex !important; align-items: flex-start; gap: 10px; margin-bottom: 12px !important; }
html.mfc-on .ec-cart .form-control__checkbox-view { width: 24px !important; height: 24px !important; border-radius: 8px !important; border: 1.5px solid #cfcae0 !important; background: #fff !important; }
html.mfc-on .ec-cart .form-control__checkbox:checked + .form-control__checkbox-view { background: var(--mfc-ink) !important; border-color: var(--mfc-ink) !important; color: #fff !important; }
html.mfc-on .ec-cart .form-control__checkbox-view svg { width: 14px !important; height: 12px !important; }
html.mfc-on .ec-cart .form-control--checkbox .form-control__inline-label, html.mfc-on .ec-cart .form-control--checkbox .form-control__inline-label * { font-size: 13px !important; line-height: 1.45 !important; color: var(--mfc-mut) !important; }
html.mfc-on .ec-cart .form-control--checkbox .form-control__inline-label a { color: var(--mfc-ink) !important; text-decoration: underline; text-underline-offset: 2px; text-decoration-color: #cfcae0; }
html.mfc-on .ec-cart .form-control--checkbox .form-control__inline-label > label:first-child { color: var(--mfc-ink) !important; }

/* buttons */
html.mfc-on .ec-cart .form-control--button.form-control--primary .form-control__button,
html.mfc-on .ec-cart .ec-form__row--continue .form-control__button {
  height: 56px !important; border-radius: 14px !important; background: linear-gradient(135deg, var(--mfc-gold1), var(--mfc-gold2)) !important; color: #1a1033 !important; border: 0 !important; box-shadow: 0 12px 26px -12px rgba(255,159,26,.9) !important; font-weight: 700 !important; font-size: 17px !important;
}
html.mfc-on .ec-cart .form-control--button.form-control--primary .form-control__button *,
html.mfc-on .ec-cart .ec-form__row--continue .form-control__button * { color: #1a1033 !important; font-weight: 700 !important; }
html.mfc-on .ec-cart .ec-cart__buttons > div { display: flex; flex-direction: column; gap: 10px; }
html.mfc-on .ec-cart .ec-cart__buttons > div > .mfc-express { order: -2; }
html.mfc-on .ec-cart .ec-cart__checkout { display: flex !important; flex-direction: column !important; }
html.mfc-on .ec-cart .ec-cart__checkout > .ec-form { order: -1; margin-top: 18px !important; }
html.mfc-on .ec-cart .ec-cart__checkout > .ec-cart__agreement { order: 0; }
html.mfc-on .ec-cart .ec-cart__checkout > .ec-cart__buttons { order: 2; margin-top: 8px !important; }
html.mfc-on .ec-cart .form-control__button .form-control__button-text, html.mfc-on .ec-cart .form-control__button .form-control__button-text * { -webkit-text-fill-color: currentColor !important; filter: none !important; }
html.mfc-on .ec-cart .ec-cart__button--checkout .form-control__button, html.mfc-on .ec-cart .ec-form__row--continue .form-control__button { -webkit-text-fill-color: #1a1033 !important; }
html.mfc-on .ec-store .ec-cart .form-control.mfc-valid input#ec-cart-email-input { border-color: var(--mfc-ok) !important; background: #fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2316a34a' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 12.5l4.5 4.5L19 7.5'/%3E%3C/svg%3E") no-repeat right 14px center / 20px !important; }
html.mfc-on .ec-store .ec-cart .form-control.mfc-invalid input#ec-cart-email-input { border-color: #ef4444 !important; }
html.mfc-on .ec-cart .ec-cart__buttons .mfc-or { order: -1; display: flex; align-items: center; gap: 10px; color: #a7a2bb; font: 600 12px "Clash Display", system-ui, sans-serif; text-transform: uppercase; letter-spacing: .06em !important; margin: 2px 0; }
html.mfc-on .ec-cart .ec-cart__buttons .mfc-or::before, html.mfc-on .ec-cart .ec-cart__buttons .mfc-or::after { content: ""; flex: 1; height: 1px; background: var(--mfc-line); }
html.mfc-on .ec-cart .ec-cart__button--stripe-express { border-radius: 14px; overflow: hidden; }

/* radio lists (delivery + payment) */
html.mfc-on .ec-cart .ec-radiogroup__items, html.mfc-on .ec-cart .ec-radiogroup__items-inner { border: 0 !important; display: flex; flex-direction: column; gap: 10px; }
html.mfc-on .ec-cart .ec-radiogroup__item { border: 1.5px solid #e6e2f0 !important; border-radius: 14px !important; padding: 14px !important; margin: 0 !important; background: #fff !important; }
html.mfc-on .ec-cart .ec-radiogroup__item--checked { border-color: var(--mfc-ink) !important; box-shadow: 0 0 0 3px rgba(20,16,43,.06) !important; }
html.mfc-on .ec-cart .ec-radiogroup__title, html.mfc-on .ec-cart .ec-radiogroup__text { white-space: normal !important; overflow: visible !important; text-overflow: clip !important; color: var(--mfc-ink) !important; font-size: 15px !important; line-height: 1.35 !important; }
html.mfc-on .ec-cart .ec-radiogroup__item--checked .ec-radiogroup__title { font-weight: 600 !important; }
html.mfc-on .ec-cart .ec-radiogroup__body { min-width: 0; padding-right: 4px; }
html.mfc-on .ec-cart .ec-radiogroup__item--Klarna .ec-radiogroup__item-wrap { padding-right: 8px; }
html.mfc-on .ec-cart .ec-radiogroup__info { flex-shrink: 0; }
html.mfc-on .ec-cart .ec-radiogroup fieldset, html.mfc-on .ec-cart .ec-radiogroup__items-inner { display: flex !important; flex-direction: column !important; gap: 10px !important; border: 0 !important; margin: 0 !important; padding: 0 !important; min-width: 0 !important; }
html.mfc-on .ec-cart .ec-radiogroup fieldset > legend { position: absolute !important; width: 1px !important; height: 1px !important; overflow: hidden !important; clip: rect(0 0 0 0) !important; }
html.mfc-on .ec-cart .ec-radiogroup .form-control__radio-view { width: 22px !important; height: 22px !important; border-radius: 50% !important; border: 2px solid #cfcae0 !important; background: #fff !important; box-shadow: none !important; display: flex !important; align-items: center !important; justify-content: center !important; }
html.mfc-on .ec-cart .ec-radiogroup .form-control__radio-view::before, html.mfc-on .ec-cart .ec-radiogroup .form-control__radio-view::after { display: none !important; content: none !important; }
html.mfc-on .ec-cart .ec-radiogroup .form-control__radio-view { position: relative !important; }
html.mfc-on .ec-cart .ec-radiogroup .form-control__radio-view-inner { position: absolute !important; top: 50% !important; left: 50% !important; margin: 0 !important; width: 8px !important; height: 8px !important; border-radius: 50% !important; background: transparent !important; transform: translate(-50%, -50%) !important; opacity: 1 !important; }
html.mfc-on .ec-cart .ec-radiogroup .form-control__radio:checked + .form-control__radio-view { border-color: var(--mfc-ink) !important; background: var(--mfc-ink) !important; }
html.mfc-on .ec-cart .ec-radiogroup .form-control__radio:checked + .form-control__radio-view .form-control__radio-view-inner { background: #fff !important; }

/* next steps list */
html.mfc-on .ec-cart .ec-cart-next__header { font-size: 15px !important; font-weight: 700 !important; color: var(--mfc-mut) !important; text-transform: uppercase; letter-spacing: .06em !important; border: 0 !important; margin-top: 26px !important; }
html.mfc-on .ec-cart .ec-cart-step--empty .ec-cart-step__wrap { padding: 12px 0 !important; border-bottom: 1px solid var(--mfc-line); }
html.mfc-on .ec-cart .ec-cart-step--empty .ec-cart-step__title { font-size: 15px !important; font-weight: 600 !important; color: var(--mfc-ink) !important; }
html.mfc-on .ec-cart .ec-cart-step--empty .ec-cart-step__body, html.mfc-on .ec-cart .ec-cart-step--empty .ec-cart-step__body * { font-size: 13px !important; }
html.mfc-on .ec-cart .ec-cart-step--done .ec-cart-step__title { font-size: 13px !important; color: var(--mfc-mut) !important; }

/* sticky total bar (phones, cart page) */
.mfc-sticky { position: fixed; left: 0; right: 0; bottom: 0; z-index: 2147482000; display: none; align-items: center; gap: 12px; padding: 12px 16px calc(12px + env(safe-area-inset-bottom)); background: rgba(255,255,255,.96); -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px); border-top: 1px solid var(--mfc-line); box-shadow: 0 -10px 30px -20px rgba(26,16,51,.35); font-family: "Clash Display", system-ui, sans-serif; transform: translateY(110%); transition: transform .25s ease; }
.mfc-sticky.on { transform: none; }
.mfc-sticky .mfc-sl { flex: 1; min-width: 0; }
.mfc-sticky small { display: block; font-size: 11px; font-weight: 600; color: var(--mfc-mut); text-transform: uppercase; letter-spacing: .06em; }
.mfc-sticky b { display: block; font-size: 20px; font-weight: 700; color: var(--mfc-ink); line-height: 1.1; }
.mfc-sticky button { border: 0; cursor: pointer; height: 48px; padding: 0 22px; border-radius: 14px; background: linear-gradient(135deg, var(--mfc-gold1), var(--mfc-gold2)); color: #1a1033; font: 700 16px "Clash Display", system-ui, sans-serif; box-shadow: 0 10px 22px -12px rgba(255,159,26,.9); }
@media (max-width: 820px) { html.mfc-cart .mfc-sticky { display: flex; } }

/* progress bar above both columns */
html.mfc-on .mfc-progress { display: flex !important; align-items: center !important; gap: 6px !important; margin: 0 0 22px !important; padding: 12px 14px !important; background: var(--mfc-bg) !important; border: 1px solid var(--mfc-line) !important; border-radius: 16px !important; font-family: "Clash Display", system-ui, sans-serif !important; max-width: 720px; }
html.mfc-on .mfc-progress .mfc-st { display: flex !important; align-items: center !important; gap: 6px !important; font-size: 12px !important; font-weight: 600 !important; color: #a39fb8 !important; white-space: nowrap !important; }
html.mfc-on .mfc-progress .mfc-st i { width: 22px !important; height: 22px !important; border-radius: 50% !important; display: inline-flex !important; align-items: center !important; justify-content: center !important; font-style: normal !important; font-size: 11px !important; font-weight: 700 !important; background: #fff !important; border: 1.5px solid #d9d5e6 !important; color: #a39fb8 !important; flex-shrink: 0 !important; }
html.mfc-on .mfc-progress .mfc-st.on, html.mfc-on .mfc-progress .mfc-st.done { color: var(--mfc-ink) !important; }
html.mfc-on .mfc-progress .mfc-st.on i { background: linear-gradient(135deg, var(--mfc-gold1), var(--mfc-gold2)) !important; border-color: transparent !important; color: #1a1033 !important; }
html.mfc-on .mfc-progress .mfc-st.done i { background: var(--mfc-ink) !important; border-color: var(--mfc-ink) !important; color: #fff !important; }
html.mfc-on .mfc-progress .mfc-ln { flex: 1 !important; height: 2px !important; min-width: 8px !important; border-radius: 2px !important; background: #e2deee !important; }
html.mfc-on .mfc-progress .mfc-ln.done { background: var(--mfc-ink) !important; }
@media (max-width: 400px) { html.mfc-on .mfc-progress .mfc-st span { display: none !important; } html.mfc-on .mfc-progress .mfc-st.on span { display: inline !important; } }

/* desktop: two tidy columns */
@media (min-width: 821px) {
  html.mfc-on .ec-cart { gap: 32px !important; align-items: flex-start !important; }
  html.mfc-on .ec-cart__sidebar { position: sticky !important; top: 24px !important; }
  html.mfc-on .ec-cart .mfc-trust { justify-content: flex-start !important; }
}

/* basket-based add-ons */
html.mfc-on .ec-cart .mfc-upsell { margin: 0 0 14px !important; padding: 12px !important; border-radius: 18px !important; border: 1.5px dashed #d6cff0 !important; background: linear-gradient(135deg, #faf8ff, #fff8ea) !important; font-family: "Clash Display", system-ui, sans-serif !important; }
html.mfc-on .ec-cart .mfc-uh { font-size: 12px !important; font-weight: 700 !important; text-transform: uppercase !important; letter-spacing: .06em !important; color: var(--mfc-mut) !important; margin: 2px 4px 8px !important; }
html.mfc-on .ec-cart .mfc-uo { display: flex !important; align-items: center !important; gap: 12px !important; padding: 8px !important; border-radius: 14px !important; background: #fff !important; border: 1px solid var(--mfc-line) !important; }
html.mfc-on .ec-cart .mfc-uo + .mfc-uo { margin-top: 8px !important; }
html.mfc-on .ec-cart .mfc-uo img { width: 48px !important; height: 48px !important; border-radius: 10px !important; object-fit: cover !important; flex-shrink: 0 !important; display: block !important; }
html.mfc-on .ec-cart .mfc-ut { flex: 1 !important; min-width: 0 !important; }
html.mfc-on .ec-cart .mfc-ut b { display: block !important; font-size: 14px !important; font-weight: 600 !important; color: var(--mfc-ink) !important; line-height: 1.25 !important; }
html.mfc-on .ec-cart .mfc-ut small { display: block !important; font-size: 12px !important; color: var(--mfc-mut) !important; margin-top: 2px !important; }
html.mfc-on .ec-cart .mfc-uo button { border: 0 !important; cursor: pointer !important; font: 700 13px "Clash Display", system-ui, sans-serif !important; padding: 9px 13px !important; border-radius: 11px !important; background: var(--mfc-ink) !important; color: #fff !important; white-space: nowrap !important; -webkit-text-fill-color: #fff !important; }
html.mfc-on .ec-cart .mfc-uo button:disabled { opacity: .7 !important; }

/* promo coupon */
html.mfc-on .ec-cart .ec-cart-coupon__wrap { display: flex !important; align-items: center !important; gap: 8px !important; }
html.mfc-on .ec-cart .ec-cart-coupon__spacer { display: none !important; }
html.mfc-on .ec-cart .ec-cart-coupon__input { flex: 1 !important; min-width: 0 !important; margin: 0 !important; }
html.mfc-on .ec-store .ec-cart .ec-cart-coupon__input input.form-control__text[type] { height: 46px !important; border-radius: 12px !important; font-size: 15px !important; text-transform: uppercase; letter-spacing: .04em !important; }
html.mfc-on .ec-cart .ec-cart-coupon__buttons { display: flex !important; gap: 6px !important; margin: 0 !important; flex-shrink: 0 !important; }
html.mfc-on .ec-cart .ec-cart-coupon__buttons .form-control { margin: 0 !important; width: auto !important; }
html.mfc-on .ec-cart .ec-cart-coupon__buttons .form-control__button { height: 46px !important; min-width: 0 !important; padding: 0 18px !important; border-radius: 12px !important; border: 0 !important; background: var(--mfc-ink) !important; color: #fff !important; font-weight: 700 !important; font-size: 14px !important; box-shadow: none !important; }
html.mfc-on .ec-cart .ec-cart-coupon__buttons .form-control__button * { color: #fff !important; -webkit-text-fill-color: #fff !important; filter: none !important; font-weight: 700 !important; }
html.mfc-on .ec-cart .ec-cart-coupon__button--cancel .form-control__button { background: transparent !important; padding: 0 8px !important; }
html.mfc-on .ec-cart .ec-cart-coupon__button--cancel .form-control__button * { color: var(--mfc-mut) !important; -webkit-text-fill-color: var(--mfc-mut) !important; }
html.mfc-on .ec-cart .ec-cart-coupon__button--apply .form-control__button { background: var(--mfc-ink) !important; }

/* completed steps: compact summary rows */
html.mfc-on .ec-cart .ec-cart-step--done { margin: 0 0 8px !important; }
html.mfc-on .ec-cart .ec-cart-step--done .ec-cart-step__wrap { padding: 0 !important; border: 0 !important; }
html.mfc-on .ec-cart .ec-cart-step--done .ec-cart-step__block { display: flex !important; align-items: center !important; gap: 12px !important; padding: 12px 14px !important; background: var(--mfc-bg) !important; border: 1px solid var(--mfc-line) !important; border-radius: 14px !important; }
html.mfc-on .ec-cart .ec-cart-step--done .ec-cart-step__icon { width: 22px !important; height: 22px !important; min-width: 22px !important; margin: 0 !important; border-radius: 50% !important; background: var(--mfc-ink) !important; border: 0 !important; display: flex !important; align-items: center !important; justify-content: center !important; color: #fff !important; }
html.mfc-on .ec-cart .ec-cart-step--done .ec-cart-step__icon svg { width: 12px !important; height: 12px !important; color: #fff !important; }
html.mfc-on .ec-cart .ec-cart-step--done .ec-cart-step__icon svg * { stroke: #fff !important; }
html.mfc-on .ec-cart .ec-cart-step--done .ec-cart-step__block > .ec-cart-step__wrap { flex: 1 !important; min-width: 0 !important; }
html.mfc-on .ec-cart .ec-cart-step--done .ec-cart-step__title { font-size: 11px !important; font-weight: 700 !important; text-transform: uppercase !important; letter-spacing: .06em !important; color: var(--mfc-mut) !important; margin: 0 0 2px !important; }
html.mfc-on .ec-cart .ec-cart-step--done .ec-cart-step__body, html.mfc-on .ec-cart .ec-cart-step--done .ec-cart-step__section { display: flex !important; align-items: baseline !important; justify-content: space-between !important; gap: 10px !important; margin: 0 !important; padding: 0 !important; }
html.mfc-on .ec-cart .ec-cart-step--done .ec-cart-step__body, html.mfc-on .ec-cart .ec-cart-step--done .ec-cart-step__section { width: 100% !important; }
html.mfc-on .ec-cart .ec-cart-step--done .ec-cart-step__change { margin-left: auto !important; }
html.mfc-on .ec-cart .ec-cart-step--done .ec-cart-step__text { font-size: 15px !important; color: var(--mfc-ink) !important; overflow: hidden !important; text-overflow: ellipsis !important; white-space: nowrap !important; min-width: 0 !important; }
html.mfc-on .ec-cart .ec-cart-step--done .ec-cart-step__change { font-size: 13px !important; font-weight: 600 !important; white-space: nowrap !important; margin: 0 !important; }
html.mfc-on .ec-cart .ec-cart-step--done + .ec-cart-step--current { margin-top: 14px !important; }

/* delivery + payment options: compact rows */
html.mfc-on .ec-cart .ec-radiogroup .ec-radiogroup__item { padding: 12px 14px !important; min-height: 0 !important; display: flex !important; align-items: center !important; gap: 12px !important; border-radius: 12px !important; }
html.mfc-on .ec-cart .ec-radiogroup fieldset, html.mfc-on .ec-cart .ec-radiogroup__items-inner { gap: 8px !important; }
html.mfc-on .ec-cart .ec-radiogroup__radio { margin: 0 !important; padding: 0 !important; flex-shrink: 0 !important; width: auto !important; min-height: 0 !important; height: auto !important; align-items: center !important; }
html.mfc-on .ec-cart .ec-radiogroup__radio .form-control { margin: 0 !important; min-height: 0 !important; }
html.mfc-on .ec-cart .ec-radiogroup__item-wrap, html.mfc-on .ec-cart .ec-radiogroup__body, html.mfc-on .ec-cart .ec-radiogroup__container { margin: 0 !important; padding: 0 !important; min-height: 0 !important; flex: 1 !important; min-width: 0 !important; }
html.mfc-on .ec-cart .ec-radiogroup__text.mfc-empty { display: none !important; }
html.mfc-on .ec-cart .ec-radiogroup__title { font-size: 15px !important; line-height: 1.3 !important; margin: 0 !important; display: flex !important; align-items: center !important; gap: 8px !important; }
html.mfc-on .ec-cart .ec-radiogroup .form-control__radio-view { width: 20px !important; height: 20px !important; }
html.mfc-on .ec-cart .ec-radiogroup__item--checked { background: #fbfaff !important; }
`;
  var st = document.createElement('style'); st.id = 'mfc-css'; st.textContent = css;
  (document.head || document.documentElement).appendChild(st);

  /* ---------------- helpers ---------------- */
  var H = document.documentElement, pageType = '';
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  var CHECK = '<svg width="14" height="14" style="width:14px;height:14px;flex:0 0 14px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

  function stepIndex() {
    var t = pageType, p = location.pathname;
    if (/PAYMENT/.test(t) || /checkout\/payment/.test(p)) return 4;
    if (/DELIVERY|SHIPPING|PICKUP/.test(t) || /checkout\/(delivery|shipping|pickup)/.test(p)) return 3;
    if (/ADDRESS/.test(t) || /checkout\/address/.test(p)) return 2;
    if (/ORDER_CONFIRMATION/.test(t) || /checkout\/order-confirmation/.test(p)) return 5;
    return 1;
  }
  function isCheckout() { return /^(CART|CHECKOUT)/.test(pageType) || /\/products\/(cart|checkout)/i.test(location.pathname); }

  /* wording: only inside the cart/checkout */
  var REWRITE = [
    [/^-->\s*Enter Your Email To Receive Order Updates!?$/i, 'Email for order updates'],
    [/^-->\s*Instagram\s*\/\s*Discord Username$/i, 'Instagram or Discord username'],
    [/^-->\s*First and Last Name$/i, 'Full name'],
    [/^-->\s*Digital Collection options$/i, 'Contact details'],
    [/^Select how the order will be shipped to you\.?$/i, 'Your name, so we know who the order is for.'],
    [/^-->\s*Digital Pickup options$/i, 'Delivery method'],
    [/^Choose how you.ll be picking up your order\.?$/i, 'Choose where you want to receive your items.'],
    [/^Pickup method$/i, 'Delivery method'],
    [/^Select your preferred pickup method\.?$/i, 'Choose where you want to receive your order.'],
    [/^Subscribe For Updates and Exclusive Bundles!?$/i, 'Send me exclusive deals & new bundles'],
    [/^I agree with$/i, 'I agree to the'],
    [/^Next$/, 'Next steps'],
    [/^-->\s*/, '']
  ];
  function cleanText(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, list = [];
    while ((n = w.nextNode())) list.push(n);
    list.forEach(function (node) {
      var raw = node.nodeValue; if (!raw || !raw.trim()) return;
      var t = raw.replace(/​/g, '').trim(), out = t;
      out = out.replace(/^\|\s*/, '');
      for (var i = 0; i < REWRITE.length; i++) { if (REWRITE[i][0].test(out)) { out = out.replace(REWRITE[i][0], REWRITE[i][1]); if (i < REWRITE.length - 1) break; } }
      if (out !== t) node.nodeValue = raw.replace(raw.replace(/^\s+|\s+$/g, ''), out);
    });
  }

  /* progress bar */
  function progress(cart) {
    var idx = stepIndex(), el = $('.mfc-progress');
    var labels = ['Cart', 'Details', 'Delivery', 'Payment'];
    if (!el || el.nextElementSibling !== cart) { if (el) el.remove(); el = document.createElement('div'); el.className = 'mfc-progress'; cart.parentNode.insertBefore(el, cart); }
    if (el.getAttribute('data-i') === String(idx)) return;
    el.setAttribute('data-i', idx);
    el.innerHTML = labels.map(function (l, i) {
      var n = i + 1, cls = n < idx ? 'done' : n === idx ? 'on' : '';
      return (i ? '<span class="mfc-ln' + (n <= idx ? ' done' : '') + '"></span>' : '') + '<span class="mfc-st ' + cls + '"><i>' + (n < idx ? '✓' : n) + '</i><span>' + l + '</span></span>';
    }).join('');
  }

  /* trust strip under the total */
  function trust(cart) {
    var sum = $('.ec-cart__summary', cart); if (!sum || (sum.nextElementSibling && sum.nextElementSibling.classList.contains('mfc-trust'))) return;
    var t = document.createElement('div'); t.className = 'mfc-trust';
    t.innerHTML = CFG.trust.map(function (x) { return '<span>' + CHECK + x + '</span>'; }).join('');
    sum.parentNode.insertBefore(t, sum.nextSibling);
  }

  /* currency: follow the currency converter shown in the total */
  function fx() {
    var base = $('.ec-cart-summary__total'), conv = $('.ec-cart-summary__price.InApp_currency_converter_CART');
    var num = function (s) { s = (s || '').replace(/\([^)]*\)/g, '').replace(/[^\d.,]/g, ''); if (/,\d{2}$/.test(s)) s = s.replace(/\./g, '').replace(',', '.'); else s = s.replace(/,/g, ''); return parseFloat(s); };
    if (base && conv && conv.offsetParent !== null) {
      var b = num(base.firstChild ? base.firstChild.textContent : base.textContent), c = num(conv.textContent);
      var sym = (conv.textContent.match(/[^\d\s.,]+/) || ['£'])[0];
      if (b > 0 && c > 0) return { rate: c / b, sym: sym, total: conv.textContent.trim() };
    }
    var bt = base ? (base.firstChild ? base.firstChild.textContent : base.textContent).trim() : '';
    return { rate: 1, sym: '£', total: bt };
  }

  /* basket-based add-ons: the bigger the basket, the bigger the offer */
  var IMG = 'https://d2j6dbq0eux0bg.cloudfront.net/images/71178600/products/';
  var TIERS = [
    { min: 0,   offers: [ { id: 869044308, name: 'x50 Bot Trades', price: 10, img: '869044308/6528425765.jpg' }, { id: 869011220, name: '50K Coins', price: 7, img: '869011220/6301008540.jpg' }, { id: 869044315, name: '5K LTM Points', price: 5, img: '869044315/6528043203.jpg' } ] },
    { min: 25,  offers: [ { id: 869044309, name: 'x100 Bot Trades', price: 15, img: '869044309/6528436257.jpg' }, { id: 869023422, name: '250K Coins', price: 14, img: '869023422/6301009219.jpg' }, { id: 869044316, name: '12.5K LTM Points', price: 10, img: '869044316/6528043221.jpg' } ] },
    { min: 60,  offers: [ { id: 869029427, name: 'x250 Bot Trades', price: 20, img: '869029427/6528425783.jpg' }, { id: 869023424, name: '1M Coins', price: 22, img: '869023424/6301019041.jpg' }, { id: 869054759, name: '50K LTM Points', price: 17.5, img: '869054759/6528043239.jpg' } ] },
    { min: 120, offers: [ { id: 869044312, name: 'x500 Bot Trades', price: 30, img: '869044312/6528425795.jpg' }, { id: 869023426, name: '5M Coins', price: 35, img: '869023426/6301013722.jpg' }, { id: 869054761, name: '150K LTM Points', price: 30, img: '869054761/6528031483.jpg' } ] }
  ];
  var addonBusy = false, cartInfo = null;
  function refreshCartIds() {
    try { Ecwid.Cart.get(function (c) { setCart(c); queue(); }); } catch (e) {}
  }
  function setCart(c) {
    var items = (c && c.items) || [], sub = 0, ids = [];
    items.forEach(function (i) { var p = i.product || {}; ids.push(p.id); if (p.price > 0) sub += p.price * (i.quantity || 1); });
    cartInfo = { ids: ids, sub: sub };
  }
  function pickOffers() {
    var tier = TIERS[0];
    TIERS.forEach(function (t) { if (cartInfo.sub >= t.min) tier = t; });
    return tier.offers.filter(function (o) { return cartInfo.ids.indexOf(o.id) === -1; }).slice(0, 2);
  }
  function addon(cart) {
    var prods = $('.ec-cart__products', cart), box = $('.mfc-upsell', cart);
    var offers = (stepIndex() === 1 && prods && cartInfo && cartInfo.sub > 0) ? pickOffers() : [];
    if (!offers.length) { if (box && !addonBusy) box.remove(); return; }
    var key = offers.map(function (o) { return o.id; }).join(','), f = fx();
    if (box && box.getAttribute('data-k') === key + f.sym) return;
    if (!box) { box = document.createElement('div'); box.className = 'mfc-upsell'; prods.parentNode.insertBefore(box, prods.nextSibling); }
    box.setAttribute('data-k', key + f.sym);
    box.innerHTML = '<div class="mfc-uh">Add to your order</div>' + offers.map(function (o) {
      return '<div class="mfc-uo" data-id="' + o.id + '"><img alt="" loading="lazy" src="' + IMG + o.img + '"><div class="mfc-ut"><b></b><small>' + f.sym + (o.price * f.rate).toFixed(2) + ' • same-day delivery</small></div><button type="button">+ Add</button></div>';
    }).join('');
    $$('.mfc-uo', box).forEach(function (row, i) {
      row.querySelector('b').textContent = offers[i].name;
      row.querySelector('button').addEventListener('click', function () {
        var btn = this, id = offers[i].id; addonBusy = true; btn.disabled = true; btn.textContent = 'Adding…';
        try { Ecwid.Cart.addProduct({ id: id, quantity: 1, callback: function (ok) { addonBusy = false; if (ok) { btn.textContent = 'Added ✓'; refreshCartIds(); } else { btn.disabled = false; btn.textContent = '+ Add'; } } }); }
        catch (e) { location.href = '/products/p' + id; }
      });
    });
  }

  /* show all items instead of the collapsed "2 items" row */
  var expanded = false;
  function expand(cart) {
    if (expanded || stepIndex() !== 1) return;
    var items = $$('.ec-cart-item:not(.ec-cart-item--summary)', cart);
    var hidden = items.length && items.every(function (i) { return i.offsetHeight === 0; });
    var toggle = $('.ec-cart-item-sum--items .form-control', cart);
    if (hidden && toggle) { expanded = true; toggle.click(); }
  }

  /* fields: helper text + live email check */
  function fields(cart) {
    var title = $('.ec-form__title', cart);
    $$('.ec-form__cell', cart).forEach(function (cell) {
      var inp = $('input[name="jphvajj"]', cell); if (!inp || $('.mfc-help', cell)) return;
      var h = document.createElement('span'); h.className = 'mfc-help'; h.textContent = 'So we can deliver your items fast. e.g. @yourname or Discord name';
      var t = $('.ec-form__title', cell); if (t) t.parentNode.insertBefore(h, t.nextSibling);
      inp.setAttribute('autocapitalize', 'off'); inp.setAttribute('autocorrect', 'off'); inp.setAttribute('spellcheck', 'false');
    });
    var em = $('#ec-cart-email-input', cart);
    if (em && !em.__mfc) {
      em.__mfc = true;
      var box = em.closest('.form-control');
      var check = function (final) {
        var v = em.value.trim(), ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
        box.classList.toggle('mfc-valid', ok);
        box.classList.toggle('mfc-invalid', !!(final && v && !ok));
        var err = box.parentNode.querySelector('.mfc-err');
        if (final && v && !ok) { if (!err) { err = document.createElement('span'); err.className = 'mfc-err'; box.parentNode.appendChild(err); } err.textContent = 'Check your email. It looks incomplete.'; }
        else if (err) err.remove();
      };
      em.__mfcCheck = check;
      em.addEventListener('input', function () { check(false); });
      em.addEventListener('blur', function () { check(true); });
      check(false);
    }
    if (em && em.__mfcCheck) em.__mfcCheck(false);
    var nm = $('#ec-full-name', cart); if (nm) nm.setAttribute('autocapitalize', 'words');
  }

  function tidy(cart) {
    $$('.ec-radiogroup__text', cart).forEach(function (t) { t.classList.toggle('mfc-empty', !t.textContent.trim() && !t.querySelector('img')); });
  }

  /* express pay first, with an "or" divider */
  function express(cart) {
    var wrap = $('.ec-cart__buttons > div', cart); if (!wrap) return;
    var stripe = $('.ec-cart__button--stripe-express', wrap);
    if (stripe && stripe.parentNode !== wrap && stripe.parentNode.parentNode === wrap) stripe.parentNode.classList.add('mfc-express');
    var hasExpress = stripe && stripe.offsetHeight > 20;
    var or = $('.mfc-or', wrap);
    if (hasExpress && !or) { or = document.createElement('div'); or.className = 'mfc-or'; or.textContent = 'or pay by card'; wrap.appendChild(or); }
    if (!hasExpress && or) or.remove();
  }

  /* sticky total + checkout bar on phones (cart step only) */
  var bar, io, target;
  function sticky(cart) {
    var on = stepIndex() === 1;
    H.classList.toggle('mfc-cart', on && isCheckout());
    if (!bar) {
      bar = document.createElement('div'); bar.className = 'mfc-sticky';
      bar.innerHTML = '<div class="mfc-sl"><small>Order total</small><b></b></div><button type="button">Checkout</button>';
      bar.querySelector('button').addEventListener('click', function () {
        var em = $('#ec-cart-email-input'), agree = $('#form-control__checkbox--agree'), user = $('input[name="jphvajj"]');
        var first = (em && !em.value.trim() && em) || (user && !user.value.trim() && user);
        var dest = first || (agree && !agree.checked && agree) || $('.ec-cart__buttons');
        if (!dest) return;
        dest.scrollIntoView({ behavior: 'smooth', block: 'center' });
        if (first) setTimeout(function () { try { first.focus({ preventScroll: true }); } catch (e) {} }, 450);
      });
      document.body.appendChild(bar);
    }
    bar.querySelector('b').textContent = fx().total;
    var btns = $('.ec-cart__buttons', cart);
    if (btns !== target) {
      target = btns; if (io) io.disconnect();
      if (btns && 'IntersectionObserver' in window) {
        io = new IntersectionObserver(function (es) { visible = es[0].isIntersecting; paint(); });
        io.observe(btns);
      }
    }
    paint();
  }
  var visible = false;
  function paint() {
    if (!bar) return;
    var show = H.classList.contains('mfc-cart') && !visible && window.scrollY > 120;
    bar.classList.toggle('on', show);
  }
  window.addEventListener('scroll', paint, { passive: true });

  /* ---------------- main loop ---------------- */
  var queued = false;
  var ready = false; // never touch the page until Ecwid has finished building it
  function run() {
    queued = false;
    if (!ready) return;
    var on = isCheckout(), cart = $('.ec-cart');
    H.classList.toggle('mfc-on', on && !!cart);
    if (!on || !cart) { H.classList.remove('mfc-cart'); if (bar) bar.classList.remove('on'); return; }
    if (mo) mo.disconnect();
    try {
      cleanText(cart); var foot = $('.ec-footer'); if (foot) cleanText(foot); progress(cart); trust(cart); fields(cart); tidy(cart); express(cart); expand(cart); addon(cart); sticky(cart);
    } catch (e) { if (window.console) console.warn('[mfc]', e); }
    if (mo) mo.observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  function queue() { if (!queued) { queued = true; (window.requestAnimationFrame || setTimeout)(run); } }
  var mo = ('MutationObserver' in window) ? new MutationObserver(queue) : null;

  function hook(n) {
    if (window.Ecwid && Ecwid.OnPageLoaded && Ecwid.OnPageLoaded.add) {
      Ecwid.OnPageLoaded.add(function (p) { pageType = (p && p.type) || ''; expanded = false; refreshCartIds(); setTimeout(function () { ready = true; queue(); }, 120); });
      if (Ecwid.OnCartChanged && Ecwid.OnCartChanged.add) Ecwid.OnCartChanged.add(function (c) { setCart(c); queue(); });
    } else if (n < 60) setTimeout(function () { hook(n + 1); }, 250);
  }
  // backup start: once Ecwid's app has mounted (page fully built), it's safe to change things
  function settle(n) {
    if (ready) return;
    var host = document.getElementById('ecwid-products');
    if (host && host.__vue_app__) {
      setTimeout(function () { if (!ready) { ready = true; refreshCartIds(); queue(); } }, 400);
    } else if ((n || 0) < 120) setTimeout(function () { settle((n || 0) + 1); }, 300);
  }
  function start() { hook(0); settle(0); window.addEventListener('popstate', function () { if (!ready) settle(0); }); if (mo) mo.observe(document.body, { childList: true, subtree: true, characterData: true }); window.addEventListener('popstate', queue); }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
