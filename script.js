let cartItems = [];
let total = 0;

function addCart(name, price) {
  cartItems.push({ name, price });
  renderCart();
}

function renderCart() {
  const list = document.getElementById("cart-list");
  list.innerHTML = "";

  total = 0;

  cartItems.forEach(item => {
    total += item.price;

    const li = document.createElement("li");
    li.textContent = `${item.name} - R$ ${item.price}`;
    list.appendChild(li);
  });

  document.getElementById("total").innerText = total.toFixed(2);
}

function sendWhatsApp() {
  let msg = "Olá! Quero pedir:%0A";

  cartItems.forEach(i => {
    msg += `- ${i.name} R$ ${i.price}%0A`;
  });

  msg += `%0ATotal: R$ ${total.toFixed(2)}`;

  window.open("https://wa.me/5500000000000?text=" + msg, "_blank");
}
