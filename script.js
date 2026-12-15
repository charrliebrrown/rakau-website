'use strict';
const menuButton = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('#mobile-nav');
function closeMenu() { menuButton.setAttribute('aria-expanded', 'false'); mobileNav.hidden = true; }
menuButton.addEventListener('click', () => { const open = menuButton.getAttribute('aria-expanded') === 'true'; menuButton.setAttribute('aria-expanded', String(!open)); mobileNav.hidden = open; });
mobileNav.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && !mobileNav.hidden) { closeMenu(); menuButton.focus(); } });
const dialog = document.querySelector('#privacy-dialog');
document.querySelector('#privacy-open').addEventListener('click', () => dialog.showModal());
document.querySelector('#privacy-close').addEventListener('click', () => dialog.close());
document.querySelector('#year').textContent = new Date().getFullYear();
const enquiry = document.querySelector('#enquiry-form');
enquiry.addEventListener('submit', event => {
  event.preventDefault();
  const values = new FormData(enquiry);
  const name = String(values.get('name')).trim();
  const contact = String(values.get('contact')).trim();
  const location = String(values.get('location')).trim();
  const project = String(values.get('project')).trim();
  if (![name, contact, location, project].every(Boolean)) { document.querySelector('#form-status').textContent = 'Please add your name, contact details, location and a short description.'; return; }
  const message = `Kia ora Charlie,\n\nI'd like to discuss a remote project with Rākau.\n\nName: ${name}\nContact: ${contact}\nLocation: ${location}\n\nThe job:\n${project}\n\nThanks,\n${name}`;
  document.querySelector('#email-copy').value = message;
  document.querySelector('#email-fallback').hidden = false;
  document.querySelector('#form-status').textContent = 'Your enquiry is ready. Send it from your email app, or copy it below. It has not been sent by this website.';
  window.location.href = `mailto:charlie@novasylva.co.nz?subject=${encodeURIComponent('Rākau project enquiry — ' + location)}&body=${encodeURIComponent(message)}`;
});
document.querySelector('#copy-enquiry').addEventListener('click', async () => {
  const text = document.querySelector('#email-copy');
  try { await navigator.clipboard.writeText(text.value); document.querySelector('#copy-enquiry').textContent = 'Copied'; }
  catch { text.focus(); text.select(); document.querySelector('#form-status').textContent = 'Select and copy the prepared enquiry, then paste it into an email to Charlie.'; }
});
