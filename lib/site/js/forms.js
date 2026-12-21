import { $$, toast } from './utils.js';

const rules = {
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || 'Vul een geldig e-mailadres in, bijvoorbeeld naam@voorbeeld.nl.',
  postcode: (v) => /^[1-9][0-9]{3}\s?[a-zA-Z]{2}$/.test(v) || 'Vul een geldige postcode in, bijvoorbeeld 1012 AB.',
  phone: (v) => /^(\+31|0031|0)[\d\s-]{8,13}$/.test(v) || 'Vul een geldig Nederlands telefoonnummer in.',
};

const requiredMsg = {
  naam: 'Vul uw naam in.',
  email: 'Vul uw e-mailadres in.',
  postcode: 'Vul uw postcode in.',
  dak: 'Kies het type dak.',
  privacy: 'Ga akkoord met de privacyverklaring om verder te gaan.',
};

function errorEl(input) {
  return input.closest('.field')?.querySelector('.field-error') || input.closest('.full')?.querySelector('.field-error');
}

function check(input) {
  const v = input.type === 'checkbox' ? input.checked : input.value.trim();
  let msg = '';
  if (input.required && !v) msg = requiredMsg[input.name] || 'Dit veld is verplicht.';
  else if (v && input.type !== 'checkbox') {
    const rule = input.type === 'email' ? rules.email : rules[input.dataset.type];
    if (rule) {
      const r = rule(v);
      if (r !== true) msg = r;
    }
  }
  const err = errorEl(input);
  if (err) err.textContent = msg;
  input.closest('.field')?.classList.toggle('has-error', !!msg);
  input.setAttribute('aria-invalid', String(!!msg));
  return !msg;
}

export function validateForm(form) {
  const inputs = $$('input, select, textarea', form);
  let firstBad = null;
  inputs.forEach((i) => {
    if (!check(i) && !firstBad) firstBad = i;
  });
  firstBad?.focus();
  return !firstBad;
}

export function initForms() {
  $$('form[novalidate]').forEach((form) => {
    $$('input, select, textarea', form).forEach((i) => {
      i.addEventListener('blur', () => i.value && check(i));
      i.addEventListener('input', () => i.getAttribute('aria-invalid') === 'true' && check(i));
      i.addEventListener('change', () => i.getAttribute('aria-invalid') === 'true' && check(i));
    });
  });

  document.querySelectorAll('[data-newsletter]').forEach((form) =>
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const ok = rules.email(form.email.value.trim()) === true;
      if (!ok) {
        form.classList.add('has-error');
        toast('Vul een geldig e-mailadres in om u aan te melden.');
        return;
      }
      form.classList.remove('has-error');
      form.reset();
      toast('U bent aangemeld. De eerste nieuwsbrief volgt in het nieuwe seizoen.');
    })
  );

  const contact = document.getElementById('contact-form');
  if (!contact) return;
  contact.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateForm(contact)) return;
    const name = contact.naam.value.trim().split(' ')[0];
    contact.reset();
    toast(`Dank u wel, ${name}. Uw offerteaanvraag is ontvangen. U hoort binnen twee werkdagen van ons.`);
  });
}
