// Product data is stored in a simple array of objects.
const products = [
  { id: 1, name: 'Headphones', price: 1299, icon: '🎧' },
  { id: 2, name: 'Keyboard', price: 899, icon: '⌨️' },
  { id: 3, name: 'Mouse', price: 499, icon: '🖱️' },
  { id: 4, name: 'Backpack', price: 799, icon: '🎒' }
];
let cart = [];
const money = amount => `₹${amount.toLocaleString('en-IN')}`;
function renderProducts() {
  products.forEach(product => {
    const card = document.createElement('article');
    card.className = 'card';
    // These values come from our own fixed product data.
    card.innerHTML = `<div class="product-icon">${product.icon}</div><h3>${product.name}</h3><p>${money(product.price)}</p><button>Add to cart</button>`;
    card.querySelector('button').addEventListener('click', () => addToCart(product));
    document.querySelector('#products').append(card);
  });
}
function addToCart(product) {
  const item = cart.find(item => item.id === product.id);
  if (item) item.quantity++;
  else cart.push({ ...product, quantity: 1 });
  renderCart();
}
function changeQuantity(id, change) {
  const item = cart.find(item => item.id === id);
  item.quantity += change;
  cart = cart.filter(item => item.quantity > 0);
  renderCart();
}
function getTotal() {
  return cart.reduce((total, item) => total + item.price * item.quantity, 0);
}
function renderCart() {
  const container = document.querySelector('#cartItems');
  container.replaceChildren();
  if (!cart.length) container.textContent = 'Your cart is empty.';
  cart.forEach(item => {
    const row = document.createElement('div');
    row.className = 'row cart-row';
    row.innerHTML = `<span>${item.name} × ${item.quantity} — ${money(item.price * item.quantity)}</span><button aria-label="Decrease ${item.name}">−</button><button aria-label="Increase ${item.name}">+</button><button>Remove</button>`;
    const buttons = row.querySelectorAll('button');
    buttons[0].onclick = () => changeQuantity(item.id, -1);
    buttons[1].onclick = () => changeQuantity(item.id, 1);
    buttons[2].onclick = () => { cart = cart.filter(product => product.id !== item.id); renderCart(); };
    container.append(row);
  });
  document.querySelector('#count').textContent = cart.reduce((count, item) => count + item.quantity, 0);
  document.querySelector('#total').textContent = money(getTotal());
  document.querySelector('#checkout').disabled = !cart.length;
}
document.querySelector('#checkout').addEventListener('click', () => {
  const preview = document.querySelector('#preview');
  preview.replaceChildren();
  cart.forEach(item => {
    const line = document.createElement('p');
    line.textContent = `${item.name} × ${item.quantity} — ${money(item.price * item.quantity)}`;
    preview.append(line);
  });
  const total = document.createElement('p');
  total.textContent = `Total: ${money(getTotal())} (demo only)`;
  preview.append(total);
  document.querySelector('#modal').showModal();
});
renderProducts();
renderCart();