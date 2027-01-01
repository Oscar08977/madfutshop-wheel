/* MadFutShop checkout upgrade v1 (light premium) - LIVE
   Cart + checkout restyle, clearer fields, progress bar, trust strip,
   sticky total bar on phones, express pay first, one-tap add-on.
   Load with: <script src="https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@<commit>/checkout.js" defer></script>
   To switch off: delete that one line in Ecwid. */
(function () {
  if (window.__mfcLoaded) return; window.__mfcLoaded = true;

  /* PREVIEW GATE: while true, only people who opened the site with ?mfcpreview=1 see the new checkout.
     (?mfcpreview=0 turns it off again.) Set to false to show it to everyone. */
  var PREVIEW_ONLY = false;
  try {
    var q = location.search.match(/[?&]mfcpreview=([01])/);
    if (q) { if (q[1] === '1') localStorage.setItem('mfc_preview', '1'); else localStorage.removeItem('mfc_preview'); }
    if (PREVIEW_ONLY && localStorage.getItem('mfc_preview') !== '1') return;
  } catch (e) { if (PREVIEW_ONLY) return; }

  var CFG = {
    addon: { id: 869011220, name: '50K Coins', price: 7.00, label: 'Add 50K Coins to your order', img: '' },
    trust: ['43,500+ orders', 'Automatic delivery', 'Secure checkout']
  };

  /* ---------------- styles ---------------- */
  var css = `
/* ORDER CONFIRMATION (thank-you page). Real Ecwid layout:
   .ec-store__confirmation-page > .ec-store__content-wrapper > .ec-page-title (big heading), .ec-confirmation__email,
   .ec-confirmation > __steps > __step > __wrap > __title.ec-header-h5 (small card heading) + __body > __section.
   Overrides the older rules in mfcrit.css, which treated every card heading as the big one. */
html body .ec-store__confirmation-page,html body .ec-store__confirmation-page .ec-store__content-wrapper,html body .ec-store__confirmation-page .ec-confirmation,html body .ec-store__confirmation-page .ec-confirmation__steps,html body .ec-store__confirmation-page .ec-page-title,html body .ec-store__confirmation-page .ec-confirmation__wrap,html body .ec-store__confirmation-page .ec-confirmation__body,html body .ec-store__confirmation-page .ec-confirmation__section,html body .ec-store__confirmation-page .ec-cart__products,html body .ec-store__confirmation-page .ec-cart-item{background:transparent!important;box-shadow:none!important}
html body .ecwid-productBrowser[class*=OrderConfirmation]{background:transparent!important}
html body .ecwid-productBrowser:has(.ec-store__confirmation-page){background:transparent!important}
html body .ec-store__confirmation-page{color:#fff!important;font-family:"Clash Display",system-ui,-apple-system,sans-serif!important}
html body .ec-store__confirmation-page .ec-store__content-wrapper{display:block!important;width:auto!important;max-width:640px!important;margin-left:auto!important;margin-right:auto!important}
html body .ec-store__confirmation-page .ec-confirmation__steps,html body .ec-store__confirmation-page .ec-confirmation__email,html body .ec-store__confirmation-page .ec-confirmation__step{max-width:none!important}
html body .ec-store__confirmation-page .ec-confirmation__email{width:auto!important;display:block!important;float:none!important}
html body .ec-store__confirmation-page .ec-page-title{text-align:center!important;padding:8px 0 10px!important;margin:0!important}
html body .ec-store__confirmation-page .ec-page-title::before{content:"";display:block;width:76px;height:76px;margin:12px auto 24px;border-radius:50%;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2306321c' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 12.6l4 4L18.2 8'/%3E%3C/svg%3E") center/46px no-repeat,radial-gradient(circle at 50% 35%,#5dffb0,#12bd6a);box-shadow:0 0 0 8px rgba(43,255,136,.12),0 0 44px rgba(43,255,136,.4);animation:mfcfPop .7s cubic-bezier(.3,1.6,.5,1) both}
html body .ec-store__confirmation-page .ec-page-title .ec-header-h1,html body .ec-store__confirmation-page .ec-page-title h1{text-align:center!important;font-size:clamp(30px,8vw,42px)!important;line-height:1.12!important;font-weight:700!important;margin:0!important;color:#fff!important;-webkit-text-fill-color:#fff!important;background:none!important;text-wrap:balance}
html body .ec-store__confirmation-page .ec-confirmation__email{text-align:center!important;margin:0 0 22px!important;font-size:15px!important;line-height:1.45!important;color:rgba(255,255,255,.75)!important;-webkit-text-fill-color:currentColor!important}
html body .ec-store__confirmation-page .ec-confirmation{max-width:none!important;margin:0 0 40px!important;padding:0!important}
html body .ec-store__confirmation-page .ec-confirmation .ec-confirmation__steps{display:flex!important;flex-direction:column!important;gap:14px!important}
html body .ec-store__confirmation-page .ec-confirmation .ec-confirmation__step{width:100%!important;float:none!important;box-sizing:border-box!important;padding:20px!important;margin:0!important}
html body .ec-store__confirmation-page .ec-confirmation .ec-confirmation__wrap{padding:0!important;margin:0!important;border:0!important}
html body .ec-store__confirmation-page .ec-confirmation .ec-confirmation__title::before,html body .ec-store__confirmation-page .ec-confirmation .ec-confirmation__title::after{content:none!important;display:none!important}
html body .ec-store__confirmation-page .ec-confirmation .ec-confirmation__title,html body .ec-store__confirmation-page .ec-confirmation .ec-confirmation__title *{text-align:left!important;text-transform:none!important;letter-spacing:0!important;font-size:19px!important;line-height:1.25!important;font-weight:700!important;color:#fff!important;-webkit-text-fill-color:#fff!important;background:none!important}
html body .ec-store__confirmation-page .ec-confirmation .ec-confirmation__title{margin:0 0 12px!important;padding:0!important}
html body .ec-store__confirmation-page .ec-confirmation .ec-confirmation__number{display:inline-block!important;margin:0 0 8px!important}
html body .ec-store__confirmation-page .ec-confirmation .ec-confirmation__section{text-align:left!important;margin:0 0 6px!important;overflow-wrap:anywhere}
html body .ec-store__confirmation-page .ec-confirmation [class*=ec-cart-item__] ,html body .ec-store__confirmation-page .ec-confirmation [class*=ec-cart-item__] *:not(img){color:#fff!important;-webkit-text-fill-color:currentColor}
html body .ec-store__confirmation-page #mfcur-note{display:none!important}
html body:has(.ec-store__confirmation-page) #mfs-small{display:none!important}
/* closed side menu: its shadow used to fade the left edge of every page */
html:not(.mfm-open) #mfm{box-shadow:none!important}
@media (prefers-reduced-motion:reduce){html body .ec-store__confirmation-page .ec-page-title::before{animation:none!important}}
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

/* phones/tablets: Ecwid pulls the checkout steps up 10px, so they ran into the Order Total card */
html.mfc-on .ec-size:not(.ec-size--s) .ec-store .ec-cart .ec-cart__steps { margin-top: 14px !important; border-top: 0 !important; }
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
html.mfc-on .ec-cart .form-control__checkbox-view { position: relative !important; flex: 0 0 22px; width: 22px !important; height: 22px !important; margin-top: -1px; display: flex !important; align-items: center; justify-content: center; border-radius: 7px !important; border: 2px solid #d6d1e6 !important; background: #fff !important; box-shadow: none !important; transition: background .18s, border-color .18s, box-shadow .18s; }
html.mfc-on .ec-cart .form-control__checkbox-view::before, html.mfc-on .ec-cart .form-control__checkbox-view::after { display: none !important; }
html.mfc-on .ec-cart .form-control--checkbox:hover .form-control__checkbox-view { border-color: #ff8a3c !important; }
html.mfc-on .ec-cart .form-control__checkbox:focus-visible + .form-control__checkbox-view { box-shadow: 0 0 0 3px rgba(255,138,60,.3) !important; }
html.mfc-on .ec-cart .form-control__checkbox:checked + .form-control__checkbox-view, html.mfc-on .ec-cart .form-control__checkbox:checked ~ .form-control__checkbox-view { background: linear-gradient(135deg,#ffb547,#ff6b3a) !important; border-color: #ff7a3c !important; box-shadow: 0 3px 10px -3px rgba(255,107,58,.6) !important; }
html.mfc-on .ec-cart .form-control__checkbox-view svg { position: relative !important; z-index: 1; width: 12px !important; height: 10px !important; opacity: 0 !important; transform: scale(.6); transition: opacity .15s, transform .18s; }
html.mfc-on .ec-cart .form-control__checkbox-view svg path { stroke: #fff !important; stroke-width: 2.6px !important; }
html.mfc-on .ec-cart .form-control__checkbox:checked + .form-control__checkbox-view svg, html.mfc-on .ec-cart .form-control__checkbox:checked ~ .form-control__checkbox-view svg { opacity: 1 !important; transform: none; }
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
.mfc-sticky { position: fixed; left: 0; right: 0; bottom: 0; z-index: 2147482000; display: none; align-items: center; gap: 12px; padding: 12px 16px calc(12px + env(safe-area-inset-bottom)); background: rgba(255,255,255,.96); -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px); border-top: 1px solid var(--mfc-line); box-shadow: 0 -10px 30px -20px rgba(26,16,51,.35); font-family: "Clash Display", system-ui, sans-serif; transform: translateY(12px); opacity: 0; visibility: hidden; pointer-events: none; transition: opacity .35s ease, transform .35s cubic-bezier(.2,.8,.2,1), visibility 0s linear .35s; will-change: opacity, transform; }
.mfc-sticky.on { transform: none; opacity: 1; visibility: visible; pointer-events: auto; transition: opacity .35s ease, transform .35s cubic-bezier(.2,.8,.2,1), visibility 0s; }
html.mfq-help #mfq { bottom: calc(16px + env(safe-area-inset-bottom)) !important; transition: transform .38s cubic-bezier(.2,.8,.2,1) !important; will-change: transform; }
html.mfq-help.mfc-bar-on #mfq { transform: translateY(-72px) !important; }
html.mfq-help.mfq-is-open #mfq { transform: none !important; }
/* "Next steps" list under the cart: compact cards with an icon each */
html.mfc-on .ec-cart-next__header { display: flex !important; align-items: center; gap: 10px; margin: 30px 0 12px !important; font: 700 12px/1 "Clash Display", system-ui, sans-serif !important; letter-spacing: .16em !important; text-transform: uppercase; color: #ffd76a !important; -webkit-text-fill-color: #ffd76a; }
html.mfc-on .ec-cart-next__header::after { content: ""; flex: 1; height: 1px; background: linear-gradient(90deg, rgba(255,215,106,.4), transparent); }
html.mfc-on .ec-cart-step--empty { position: relative; margin: 0 0 8px !important; padding: 13px 14px 13px 60px !important; border: 1px solid rgba(255,255,255,.08) !important; border-radius: 16px; background: linear-gradient(165deg, rgba(40,31,96,.5), rgba(17,13,44,.7)) !important; }
html.mfc-on .ec-cart-step--empty::before { position: absolute; left: 13px; top: 50%; transform: translateY(-50%); width: 34px; height: 34px; border-radius: 11px; display: grid; place-items: center; font-size: 16px; line-height: 1; background: rgba(255,215,106,.1); border: 1px solid rgba(255,215,106,.3); content: "•"; }
html.mfc-on .ec-cart-step--address::before { content: "👤"; }
html.mfc-on .ec-cart-step--delivery::before { content: "⚡"; }
html.mfc-on .ec-cart-step--payment::before { content: "💳"; }
html.mfc-on .ec-cart-step--order-confirmation::before { content: "✅"; }
html.mfc-on .ec-cart-step--empty::after { display: none !important; }
html.mfc-on .ec-cart-step--empty .ec-cart-step__anchor { display: none !important; }
html.mfc-on .ec-cart-step--empty .ec-cart-step__wrap, html.mfc-on .ec-cart-step--empty .ec-cart-step__wrap > div { padding: 0 !important; margin: 0 !important; border: 0 !important; min-height: 0 !important; }
html.mfc-on .ec-cart-step--empty .ec-cart-step__title { margin: 0 !important; font: 700 15px/1.25 "Clash Display", system-ui, sans-serif !important; color: #fff !important; -webkit-text-fill-color: #fff; }
html.mfc-on .ec-cart-step--empty .ec-cart-step__body, html.mfc-on .ec-cart-step--empty .ec-cart-step__section { margin: 3px 0 0 !important; padding: 0 !important; font-size: 12.5px !important; line-height: 1.4 !important; color: rgba(255,255,255,.55) !important; -webkit-text-fill-color: rgba(255,255,255,.55); }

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

/* numbered steps */
html.mfc-on .mfc-num { display: inline-flex !important; align-items: center !important; justify-content: center !important; width: 24px !important; height: 24px !important; margin: 0 9px 0 0 !important; border-radius: 50% !important; background: linear-gradient(135deg, #ffd76a, #ff8a3c) !important; color: #1a1300 !important; -webkit-text-fill-color: #1a1300 !important; font: 800 13px/1 "Clash Display", system-ui, sans-serif !important; font-style: normal !important; vertical-align: middle !important; flex: none !important; box-shadow: 0 0 0 3px rgba(255,190,80,.16) !important; transition: background .3s, box-shadow .3s, transform .3s !important; position: relative; top: -1px; }
html.mfc-on .mfc-num.ok { background: #16a34a !important; color: #fff !important; -webkit-text-fill-color: #fff !important; box-shadow: 0 0 0 3px rgba(22,163,74,.18) !important; }
html.mfc-on .mfc-num.next { animation: mfcNum 1.6s ease-in-out infinite !important; }
@keyframes mfcNum { 0%,100% { box-shadow: 0 0 0 3px rgba(255,190,80,.25), 0 0 14px rgba(255,170,60,.55); transform: scale(1); } 50% { box-shadow: 0 0 0 7px rgba(255,190,80,0), 0 0 22px rgba(255,170,60,.8); transform: scale(1.1); } }
html.mfc-on .ec-cart .mfc-next-in { border-color: #ffd76a !important; box-shadow: 0 0 0 3px rgba(255,215,106,.18), 0 0 18px -4px rgba(255,190,80,.55) !important; }
@media (prefers-reduced-motion: reduce) { html.mfc-on .mfc-num.next { animation: none !important; } }

/* trust row under the steps */
html.mfc-on .mfc-trust-top { display: flex !important; flex-wrap: wrap !important; justify-content: center !important; gap: 4px 16px !important; margin: -12px 0 20px !important; padding: 0 4px !important; font: 600 12.5px/1.3 "Clash Display", system-ui, sans-serif !important; color: rgba(255,255,255,.62) !important; letter-spacing: 0 !important; }
html.mfc-on .mfc-trust-top span { display: inline-flex !important; align-items: center !important; gap: 5px !important; white-space: nowrap !important; color: inherit !important; }
html.mfc-on .mfc-trust-top svg { width: 13px !important; height: 13px !important; color: #2bff88 !important; flex-shrink: 0 !important; }
@media (max-width: 420px) { html.mfc-on .mfc-trust-top { gap: 4px 12px !important; font-size: 11.5px !important; margin-top: -14px !important; } html.mfc-on .mfc-trust-top svg { width: 12px !important; height: 12px !important; } }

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

/* delivery: brand icons, recommended badge, info cards */
html.mfc-on .ec-cart .ec-cart-step .ec-radiogroup__item .ec-radiogroup__title::before { display: none !important; content: none !important; background: none !important; width: 0 !important; height: 0 !important; }
html.mfc-on .ec-cart .mfc-dm-ico { flex: 0 0 30px; width: 30px; height: 30px; border-radius: 9px; display: inline-flex; align-items: center; justify-content: center; color: #fff; background: var(--b); box-shadow: 0 4px 12px -3px var(--g); transition: box-shadow .25s, transform .25s; }
html.mfc-on .ec-cart .mfc-dm-ico svg { width: 17px; height: 17px; display: block; }
html.mfc-on .ec-cart .ec-radiogroup__item--checked .mfc-dm-ico { box-shadow: 0 0 0 3px #fff, 0 0 16px 2px var(--g); transform: scale(1.04); }
html.mfc-on .ec-cart .mfc-dm-discord { --b: #5865F2; --g: rgba(88,101,242,.55); }
html.mfc-on .ec-cart .mfc-dm-instagram { --b: radial-gradient(circle at 30% 107%, #fdf497 0%, #fd5949 45%, #d6249f 60%, #285AEB 90%); --g: rgba(214,36,159,.5); }
html.mfc-on .ec-cart .mfc-dm-whatsapp { --b: #25D366; --g: rgba(37,211,102,.55); }
html.mfc-on .ec-cart .mfc-dm-sms { --b: linear-gradient(180deg, #5ac8fa, #0a84ff); --g: rgba(10,132,255,.5); }
html.mfc-on .ec-cart .mfc-dm-row-discord { position: relative !important; overflow: visible !important; margin-top: 8px !important; }
html.mfc-on .ec-cart .mfc-dm-row-discord .ec-radiogroup__item-wrap, html.mfc-on .ec-cart .mfc-dm-row-discord .ec-radiogroup__body, html.mfc-on .ec-cart .mfc-dm-row-discord .ec-radiogroup__container, html.mfc-on .ec-cart .mfc-dm-row-discord .ec-radiogroup__title { position: static !important; overflow: visible !important; }
html.mfc-on .ec-cart .mfc-rec { position: absolute !important; margin: 0 !important; top: -10px; right: 14px; z-index: 2; line-height: 1 !important; font-size: 10px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; color: #3b2a00; background: linear-gradient(135deg, var(--mfc-gold1), var(--mfc-gold2)); padding: 4px 8px; border-radius: 999px; box-shadow: 0 3px 10px -3px rgba(255,159,26,.7); white-space: nowrap; }
html.mfc-on .ec-cart .mfc-dm-row-discord { border-color: rgba(88,101,242,.35) !important; }
html.mfc-on .ec-cart .mfc-dm-row-discord.ec-radiogroup__item--checked { border-color: #5865F2 !important; box-shadow: 0 0 0 3px rgba(88,101,242,.12), 0 8px 22px -12px rgba(88,101,242,.6) !important; }
html.mfc-on .ec-cart .mfc-dc-on > :not(.mfc-dc) { display: none !important; }
html.mfc-on .ec-cart .mfc-dc-on { margin-top: 14px !important; }
html.mfc-on .ec-cart .mfc-dc { position: relative; border-radius: 18px; padding: 1.5px; background: conic-gradient(from var(--a, 0deg), var(--c1), var(--c2), var(--c1)); box-shadow: 0 14px 40px -18px var(--g); animation: mfcSpin 6s linear infinite; isolation: isolate; }
html.mfc-on .ec-cart .mfc-dc::after { content: ""; position: absolute; inset: -6px; border-radius: 24px; background: radial-gradient(60% 60% at 50% 0%, var(--g), transparent 70%); opacity: .55; z-index: -1; filter: blur(14px); animation: mfcPulse 3.2s ease-in-out infinite; }
@property --a { syntax: '<angle>'; inherits: false; initial-value: 0deg; }
@keyframes mfcSpin { to { --a: 360deg; } }
@keyframes mfcPulse { 50% { opacity: .9; } }
@keyframes mfcShine { 0% { transform: translateX(-120%) skewX(-20deg); } 55%,100% { transform: translateX(320%) skewX(-20deg); } }
html.mfc-on .ec-cart .mfc-dc-in { position: relative; overflow: hidden; border-radius: 16.5px; background: radial-gradient(120% 80% at 100% 0%, rgba(255,255,255,.07), transparent 60%), linear-gradient(160deg, #1d1640 0%, #120d2a 100%); color: #fff; padding: 18px 18px 16px; }
html.mfc-on .ec-cart .mfc-dc-in::before { content: ""; position: absolute; top: 0; bottom: 0; left: 0; width: 35%; background: linear-gradient(90deg, transparent, rgba(255,255,255,.08), transparent); animation: mfcShine 5s ease-in-out infinite; pointer-events: none; }
html.mfc-on .ec-cart .mfc-dc-h { display: flex; align-items: center; gap: 12px; margin-bottom: 14px; }
html.mfc-on .ec-cart .mfc-dc-h .mfc-dm-ico { flex-basis: 42px; width: 42px; height: 42px; border-radius: 12px; box-shadow: 0 0 22px -2px var(--g); }
html.mfc-on .ec-cart .mfc-dc-h .mfc-dm-ico svg { width: 23px; height: 23px; }
html.mfc-on .ec-cart .mfc-dc-t { font-size: 18px; font-weight: 700; line-height: 1.15; letter-spacing: .01em; color: #fff; }
html.mfc-on .ec-cart .mfc-dc-s { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 5px; }
html.mfc-on .ec-cart .mfc-dc-p { font-size: 11px; font-weight: 600; color: #cfc8ff; background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.1); padding: 3px 8px; border-radius: 999px; }
html.mfc-on .ec-cart .mfc-dc-p.gold { color: #3b2a00; background: linear-gradient(135deg, var(--mfc-gold1), var(--mfc-gold2)); border: 0; }
html.mfc-on .ec-cart .mfc-dc ol { list-style: none; margin: 0 0 16px; padding: 0; display: flex; flex-direction: column; gap: 10px; }
html.mfc-on .ec-cart .mfc-dc li { display: flex; gap: 11px; align-items: flex-start; font-size: 14px; line-height: 1.4; color: #e9e6ff; }
html.mfc-on .ec-cart .mfc-dc li b { color: #fff; font-weight: 700; }
html.mfc-on .ec-cart .mfc-dc li > span:first-child { flex: 0 0 24px; height: 24px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; color: #3b2a00; background: linear-gradient(135deg, var(--mfc-gold1), var(--mfc-gold2)); margin-top: -1px; }
html.mfc-on .ec-cart .mfc-dc-cta { display: flex !important; align-items: center; justify-content: center; gap: 9px; width: 100%; box-sizing: border-box; padding: 13px 16px; border-radius: 12px; background: var(--b); color: #fff !important; -webkit-text-fill-color: #fff; text-decoration: none !important; font-weight: 700; font-size: 15px; box-shadow: 0 8px 22px -8px var(--g); transition: transform .15s, box-shadow .15s; }
html.mfc-on .ec-cart .mfc-dc-cta:hover { transform: translateY(-1px); box-shadow: 0 12px 26px -8px var(--g); }
html.mfc-on .ec-cart .mfc-dc-cta svg { width: 18px; height: 18px; }
html.mfc-on .ec-cart .mfc-dc-n { margin: 10px 0 0; text-align: center; font-size: 12px; color: #a59fd0; }
html.mfc-on .ec-cart .mfc-dc li, html.mfc-on .ec-cart .mfc-dc li span { color: #e9e6ff !important; -webkit-text-fill-color: #e9e6ff !important; }
html.mfc-on .ec-cart .mfc-dc li b { color: #fff !important; -webkit-text-fill-color: #fff !important; font-weight: 700 !important; }
html.mfc-on .ec-cart .mfc-dc li > span:first-child { color: #3b2a00 !important; -webkit-text-fill-color: #3b2a00 !important; }
html.mfc-on .ec-cart .mfc-dc-t { color: #fff !important; -webkit-text-fill-color: #fff !important; }
html.mfc-on .ec-cart .mfc-dc p.mfc-dc-n { margin: 10px 0 0 !important; padding: 0 !important; color: #a59fd0 !important; -webkit-text-fill-color: #a59fd0 !important; font-size: 12px !important; line-height: 1.3 !important; }
html.mfc-on .ec-cart .mfc-dc ol { margin: 0 0 16px !important; padding: 0 !important; }
html.mfc-on .ec-cart .mfc-dc li { margin: 0 !important; padding: 0 !important; }
html.mfc-on .ec-cart .mfc-dc-cta span { color: #fff !important; -webkit-text-fill-color: #fff !important; }
html.mfc-on .ec-cart .mfc-dc-cta.mfc-dm-instagram { background: linear-gradient(90deg, #f58529, #dd2a7b 45%, #8134af 78%, #515bd4) !important; }
html.mfc-on .ec-cart .mfc-dc li, html.mfc-on .ec-cart .mfc-dc li span { line-height: 1.4 !important; }
@media (prefers-reduced-motion: reduce) { html.mfc-on .ec-cart .mfc-dc, html.mfc-on .ec-cart .mfc-dc::after, html.mfc-on .ec-cart .mfc-dc-in::before { animation: none !important; } }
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
    [/^I agree with$/i, 'Please deliver straight away, within the 14-day cancellation period. I understand that I lose my right to cancel digital items once they are delivered. I also agree to the'],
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
    var nx = el && el.nextElementSibling; if (nx && nx.classList.contains('mfc-trust')) nx = nx.nextElementSibling;
    if (!el || nx !== cart) { if (el) el.remove(); var ot = $('.mfc-trust'); if (ot) ot.remove(); el = document.createElement('div'); el.className = 'mfc-progress'; cart.parentNode.insertBefore(el, cart); }
    if (el.getAttribute('data-i') === String(idx)) return;
    el.setAttribute('data-i', idx);
    el.innerHTML = labels.map(function (l, i) {
      var n = i + 1, cls = n < idx ? 'done' : n === idx ? 'on' : '';
      return (i ? '<span class="mfc-ln' + (n <= idx ? ' done' : '') + '"></span>' : '') + '<span class="mfc-st ' + cls + '"><i>' + (n < idx ? '✓' : n) + '</i><span>' + l + '</span></span>';
    }).join('');
  }

  /* numbered steps: 1 email, 2 Instagram/Discord, 3 agree box. The next one to do pulses and its box glows; done ones turn into a tick */
  var NUMS = [[/^Email for order updates$/i, 'text'], [/^Instagram or Discord username$/i, 'text'], [/(^I|I also) agree to the\b/i, 'checkbox']];
  function deepest(root, re) {
    var hit = null;
    $$('label, div, span, p, legend, h3, h4', root).forEach(function (x) {
      if (x.closest('.mfc-num')) return;
      var tx = (x.textContent || '').replace(/^\s*[1-3✓]\s*/, '').trim();
      if (!re.test(tx)) return;
      if (!hit || hit.contains(x)) hit = x;
    });
    return hit;
  }
  function inputFor(el, kind) {
    var p = el, i = 0, inp = null;
    if (kind === 'checkbox') { for (; p && i < 5 && !inp; i++, p = p.parentElement) inp = p.querySelector('input[type=checkbox]'); return inp; }
    var all = $$('input:not([type=hidden]):not([type=checkbox]):not([type=radio]), textarea');
    for (var k = 0; k < all.length; k++) if (el.compareDocumentPosition(all[k]) & Node.DOCUMENT_POSITION_FOLLOWING) return all[k];
    return null;
  }
  function numbers(cart) {
    var nextSet = false;
    NUMS.forEach(function (d, i) {
      var el = deepest(cart, d[0]); if (!el) return;
      var b = el.querySelector(':scope > .mfc-num');
      if (!b) { b = document.createElement('i'); b.className = 'mfc-num'; b.setAttribute('aria-hidden', 'true'); el.insertBefore(b, el.firstChild); el.classList.add('mfc-numd'); }
      var inp = inputFor(el, d[1]), v = inp ? (d[1] === 'checkbox' ? inp.checked : String(inp.value || '').trim()) : false;
      var done = d[1] === 'checkbox' ? !!v : (i === 0 ? /.+@.+\..+/.test(v) : v.length > 1);
      var isNext = !done && !nextSet; if (isNext) nextSet = true;
      var txt = done ? '✓' : String(i + 1); if (b.textContent !== txt) b.textContent = txt;
      b.classList.toggle('ok', done); b.classList.toggle('next', isNext);
      if (inp) inp.classList.toggle('mfc-next-in', isNext && d[1] !== 'checkbox');
    });
  }
  document.addEventListener('input', function (e) { if (H.classList.contains('mfc-on') && e.target.closest && e.target.closest('.ec-cart')) { var c = e.target.closest('.ec-cart'); try { numbers(c); } catch (x) {} } }, true);
  document.addEventListener('change', function (e) { if (H.classList.contains('mfc-on') && e.target.closest && e.target.closest('.ec-cart')) { var c = e.target.closest('.ec-cart'); try { numbers(c); } catch (x) {} } }, true);

  /* trust strip: one slim row right under the Cart / Details / Delivery / Payment steps */
  function trust(cart) {
    var pr = $('.mfc-progress'); if (!pr) return;
    var old = $$('.mfc-trust').filter(function (x) { return x.previousElementSibling !== pr; }); old.forEach(function (x) { x.remove(); });
    if (pr.nextElementSibling && pr.nextElementSibling.classList.contains('mfc-trust')) return;
    var t = document.createElement('div'); t.className = 'mfc-trust mfc-trust-top';
    t.innerHTML = CFG.trust.map(function (x) { return '<span>' + CHECK + x + '</span>'; }).join('');
    pr.parentNode.insertBefore(t, pr.nextSibling);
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
    { min: 0,   offers: [ { id: 869044308, name: 'x50 Bot Trades', price: 10, img: 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@9bb1071f603b6df809c156c1af3a850860ad324e/og-bot-50.jpg' }, { id: 869011220, name: '50K Coins', price: 7, img: '869011220/6301008540.jpg' }, { id: 869044315, name: '5K LTM Points', price: 5, img: '869044315/6528043203.jpg' } ] },
    { min: 25,  offers: [ { id: 869044309, name: 'x100 Bot Trades', price: 15, img: 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@9bb1071f603b6df809c156c1af3a850860ad324e/og-bot-100.jpg' }, { id: 869023422, name: '250K Coins', price: 14, img: '869023422/6301009219.jpg' }, { id: 869044316, name: '12.5K LTM Points', price: 10, img: '869044316/6528043221.jpg' } ] },
    { min: 60,  offers: [ { id: 869029427, name: 'x250 Bot Trades', price: 20, img: 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@9bb1071f603b6df809c156c1af3a850860ad324e/og-bot-250.jpg' }, { id: 869023424, name: '1M Coins', price: 22, img: '869023424/6301019041.jpg' }, { id: 869054759, name: '50K LTM Points', price: 17.5, img: '869054759/6528043239.jpg' } ] },
    { min: 120, offers: [ { id: 869044312, name: 'x500 Bot Trades', price: 30, img: 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@9bb1071f603b6df809c156c1af3a850860ad324e/og-bot-500.jpg' }, { id: 869023426, name: '5M Coins', price: 35, img: '869023426/6301013722.jpg' }, { id: 869054761, name: '150K LTM Points', price: 30, img: '869054761/6528031483.jpg' } ] }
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
  var ADDON_OPTS = { '--> Super Savers:': 'No Thanks!' };
  function addon(cart) {
    var prods = $('.ec-cart__products', cart), box = $('.mfc-upsell', cart);
    var offers = (stepIndex() === 1 && prods && cartInfo && cartInfo.sub > 0) ? pickOffers() : [];
    if (!offers.length) { if (box && !addonBusy) box.remove(); return; }
    var key = offers.map(function (o) { return o.id; }).join(','), f = fx();
    if (box && box.getAttribute('data-k') === key + f.sym) return;
    if (!box) { box = document.createElement('div'); box.className = 'mfc-upsell'; prods.parentNode.insertBefore(box, prods.nextSibling); }
    box.setAttribute('data-k', key + f.sym);
    box.innerHTML = '<div class="mfc-uh">Add to your order</div>' + offers.map(function (o) {
      return '<div class="mfc-uo" data-id="' + o.id + '"><img alt="" loading="lazy" src="' + (/^https/.test(o.img) ? '' : IMG) + o.img + '"><div class="mfc-ut"><b></b><small>' + f.sym + (o.price * f.rate).toFixed(2) + ' • automatic delivery</small></div><button type="button">+ Add</button></div>';
    }).join('');
    $$('.mfc-uo', box).forEach(function (row, i) {
      row.querySelector('b').textContent = offers[i].name;
      row.querySelector('button').addEventListener('click', function () {
        var btn = this, id = offers[i].id; addonBusy = true; btn.disabled = true; btn.textContent = 'Adding…';
        var fail = function () { addonBusy = false; btn.disabled = false; btn.textContent = '+ Add'; try { Ecwid.openPage('product', { id: id }); } catch (e) {} };
        try {
          // every add-on product has a required "Super Savers" choice; send "No Thanks!" so the add goes through
          Ecwid.Cart.addProduct({ id: id, quantity: 1, options: ADDON_OPTS, callback: function (ok, p, c) {
            var inCart = c && c.items && c.items.some(function (it) { return it.product && it.product.id === id; });
            if (ok && inCart) { addonBusy = false; btn.textContent = 'Added ✓'; refreshCartIds(); } else fail();
          } });
        } catch (e) { fail(); }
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
    var y = window.scrollY, was = bar.classList.contains('on');
    var show = H.classList.contains('mfc-cart') && !visible && (was ? y > 60 : y > 160);
    clearTimeout(hideT);
    if (show === was) return;
    if (show) { bar.classList.add('on'); H.classList.add('mfc-bar-on'); }
    /* hide after a short pause, so a quick scroll past the real buttons does not make it flicker */
    else hideT = setTimeout(function () { bar.classList.remove('on'); H.classList.remove('mfc-bar-on'); }, 180);
  }
  var hideT = 0;
  window.addEventListener('scroll', paint, { passive: true });


  /* ---------------- delivery methods ---------------- */
  var ICO = {
    discord: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.3 4.4A19.6 19.6 0 0 0 15.4 3l-.6 1.3a18 18 0 0 0-5.6 0L8.6 3a19.5 19.5 0 0 0-4.9 1.4C.6 9 -.3 13.5.2 18a19.7 19.7 0 0 0 6 3l1.3-2a12.7 12.7 0 0 1-2-1l.5-.4a14 14 0 0 0 12 0l.5.4c-.6.4-1.3.7-2 1l1.3 2a19.6 19.6 0 0 0 6-3c.5-5.2-.9-9.7-3.5-13.6zM8.3 15.3c-1.2 0-2.1-1.1-2.1-2.4s.9-2.4 2.1-2.4 2.2 1.1 2.1 2.4c0 1.3-.9 2.4-2.1 2.4zm7.4 0c-1.2 0-2.1-1.1-2.1-2.4s.9-2.4 2.1-2.4 2.2 1.1 2.1 2.4c0 1.3-.9 2.4-2.1 2.4z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="3" width="18" height="18" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .2-1.2c-.1-.1-.3-.2-.5-.3z"/></svg>',
    sms: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3C6.5 3 2 6.6 2 11.1c0 2.5 1.4 4.8 3.7 6.3L5 21l4-2.2c1 .3 2 .4 3 .4 5.5 0 10-3.6 10-8.1S17.5 3 12 3z"/></svg>'
  };
  var ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var ORDER_STEP = 'Find your <b>order number</b> in your confirmation email (e.g. <b>#4HYRA</b>).';
  var METHODS = {
    discord: { t: 'Discord pickup', c1: '#5865F2', c2: '#9aa4ff', rec: true,
      steps: [ORDER_STEP, 'Join our Discord server, <b>MadFUT Store 27</b>.', 'Go to <b>#tickets</b> and open a <b>Shop</b> ticket.', 'Send your order number and our staff will deliver it.'],
      cta: 'Join our Discord', href: 'https://discord.gg/Gkxj2jzgsv' },
    instagram: { t: 'Instagram pickup', c1: '#d6249f', c2: '#fd5949',
      steps: [ORDER_STEP, 'Message our official account, <b>@madfut.apps</b>.', 'Send your order number and our staff will deliver it.'],
      cta: 'Message @madfut.apps', href: 'https://ig.me/m/madfut.apps' },
    whatsapp: { t: 'WhatsApp pickup', c1: '#25D366', c2: '#9bf0b8',
      steps: [ORDER_STEP, 'Message us on WhatsApp at <b>+353 89 947 9063</b>.', 'Send your order number and our staff will deliver it.'],
      cta: 'WhatsApp +353 89 947 9063', href: 'https://wa.me/353899479063' },
    sms: { t: 'SMS pickup', c1: '#0a84ff', c2: '#5ac8fa',
      steps: [ORDER_STEP, 'Text your order number to <b>+353 89 947 9063</b>.', 'Our staff will reply and deliver your order.'],
      cta: 'Text +353 89 947 9063', href: 'sms:+353899479063' }
  };
  function methodOf(item) {
    var t = (item.querySelector('.ec-radiogroup__title') || item).textContent.toLowerCase();
    if (/discord/.test(t)) return 'discord'; if (/instagram/.test(t)) return 'instagram';
    if (/whatsapp/.test(t)) return 'whatsapp'; if (/\bsms\b|text us/.test(t)) return 'sms'; return '';
  }
  function delivery(cart) {
    var step = $('.ec-cart-step--current', cart);
    var items = step ? $$('.ec-radiogroup__item', step) : [];
    var any = false, picked = '';
    items.forEach(function (it) {
      var m = methodOf(it); if (!m || !it.querySelector('input[name="delivery-shipping-option"]')) return;
      any = true;
      var title = it.querySelector('.ec-radiogroup__title');
      if (title && !title.querySelector('.mfc-dm-ico')) {
        var ic = document.createElement('span'); ic.className = 'mfc-dm-ico mfc-dm-' + m; ic.innerHTML = ICO[m];
        title.insertBefore(ic, title.firstChild);
        if (METHODS[m].rec) { var r = document.createElement('span'); r.className = 'mfc-rec'; r.textContent = 'Recommended'; title.appendChild(r); }
      }
      it.classList.add('mfc-dm-row-' + m);
      var inp = it.querySelector('input'); if (inp && inp.checked) picked = m;
    });
    var desc = step && $('.ec-cart-step__section--description', step);
    if (!any || !desc) return;
    var card = $('.mfc-dc', desc);
    if (!picked) { desc.classList.remove('mfc-dc-on'); if (card) card.remove(); return; }
    if (card && card.getAttribute('data-m') === picked) { desc.classList.add('mfc-dc-on'); return; }
    if (card) card.remove();
    var M = METHODS[picked];
    card = document.createElement('div'); card.className = 'mfc-dc mfc-dm-' + picked; card.setAttribute('data-m', picked);
    card.style.setProperty('--c1', M.c1); card.style.setProperty('--c2', M.c2);
    card.innerHTML = '<div class="mfc-dc-in"><div class="mfc-dc-h"><span class="mfc-dm-ico mfc-dm-' + picked + '">' + ICO[picked] + '</span><div><div class="mfc-dc-t">' + M.t + '</div><div class="mfc-dc-s"><span class="mfc-dc-p">⚡ Less than 5 minutes</span>' + (M.rec ? '<span class="mfc-dc-p gold">★ Recommended</span>' : '') + '</div></div></div>' +
      '<ol>' + M.steps.map(function (x, i) { return '<li><span>' + (i + 1) + '</span><span>' + x + '</span></li>'; }).join('') + '</ol>' +
      '<a class="mfc-dc-cta mfc-dm-' + picked + '" href="' + M.href + '"' + (/^https/.test(M.href) ? ' target="_blank" rel="noopener"' : '') + '>' + ICO[picked] + '<span>' + M.cta + '</span>' + ARROW + '</a>' +
      '<p class="mfc-dc-n">You can open this link now or after you pay.</p></div>';
    desc.appendChild(card); desc.classList.add('mfc-dc-on');
  }

  /* ---------------- main loop ---------------- */
  var queued = false;
  var ready = false; // never touch the page until Ecwid has finished building it
  function run() {
    queued = false;
    if (!ready) return;
    var on = isCheckout(), cart = $('.ec-cart');
    H.classList.toggle('mfc-on', on && !!cart);
    if (!on || !cart) { H.classList.toggle('mfc-cart', false); if (bar) bar.classList.toggle('on', false); return; }
    if (mo) mo.disconnect();
    try {
      cleanText(cart); var foot = $('.ec-footer'); if (foot) cleanText(foot); progress(cart); trust(cart); fields(cart); try { numbers(cart); } catch (e) {} tidy(cart); express(cart); expand(cart); addon(cart); sticky(cart); delivery(cart);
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
