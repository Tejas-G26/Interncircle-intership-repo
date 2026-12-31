const billing = document.querySelector('#billing');
function updatePrices() {
  document.querySelectorAll('.price').forEach(price => {
    const monthly = Number(price.dataset.monthly);
    const amount = billing.checked ? Math.round(monthly * 12 * 0.8) : monthly;
    price.textContent = `₹${amount.toLocaleString('en-IN')} / ${billing.checked ? 'year' : 'month'}`;
  });
}
billing.addEventListener('change', updatePrices);
document.querySelectorAll('.plan button').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelector('#selection').textContent = button.textContent.replace('Choose', 'Selected') + (billing.checked ? ' — yearly' : ' — monthly');
  });
});
updatePrices();