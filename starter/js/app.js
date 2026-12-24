const products = {
  1: { name: "Gói Gym Cơ bản", price: 699000, image: "assets/images/item-01.jpg" },
  2: { name: "Gói Yoga Thư giãn", price: 799000, image: "assets/images/item-02.jpg" },
  3: { name: "Gói PT Cá nhân", price: 1990000, image: "assets/images/item-03.jpg" },
};

let cart = JSON.parse(localStorage.getItem("cart")) || {};

const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cart-total");
const clearBtn = document.getElementById("clearCart");
const form = document.getElementById("checkoutForm");

const formatMoney = (n) => n.toLocaleString("vi-VN") + " đ";

function renderCart() {
  let count = 0;
  let total = 0;
  let rows = "";

  for (const [id, qty] of Object.entries(cart)) {
    const p = products[id];
    if (!p) continue;

    count += qty;
    total += p.price * qty;
    rows += `
      <tr>
        <td><img src="${p.image}" alt="" width="45" height="30" class="me-2">${p.name}</td>
        <td>${formatMoney(p.price)}</td>
        <td class="text-nowrap">
          <button type="button" class="btn btn-sm btn-light" data-action="decrease" data-id="${id}">−</button>
          <span class="mx-2">${qty}</span>
          <button type="button" class="btn btn-sm btn-light" data-action="increase" data-id="${id}">+</button>
        </td>
        <td class="fw-bold text-success">${formatMoney(p.price * qty)}</td>
        <td><button type="button" class="btn btn-sm btn-link text-danger" data-action="remove" data-id="${id}">Xóa</button></td>
      </tr>`;
  }

  cartItems.innerHTML =
    rows || `<tr><td colspan="5" class="text-center text-muted">Giỏ hàng đang trống.</td></tr>`;
  cartCount.textContent = count;
  cartTotal.textContent = formatMoney(total);
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

document.querySelectorAll(".btn-add").forEach((btn) => {
  btn.addEventListener("click", () => {
    const id = btn.dataset.id;
    cart[id] = (cart[id] || 0) + 1;
    saveCart();
  });
});

cartItems.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;

  const { action, id } = btn.dataset;
  if (action === "increase") cart[id]++;
  if (action === "decrease" && cart[id] > 1) cart[id]--;
  if (action === "remove") delete cart[id];
  saveCart();
});

clearBtn.addEventListener("click", () => {
  cart = {};
  saveCart();
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const nameInput = document.getElementById("name");
  nameInput.value = nameInput.value.trim();

  form.classList.add("was-validated");
  if (!form.checkValidity()) return;

  if (Object.keys(cart).length === 0) {
    alert("Vui lòng chọn ít nhất một gói tập.");
    return;
  }

  alert(`Đăng ký thành công! Cảm ơn ${nameInput.value}.`);
  form.reset();
  form.classList.remove("was-validated");
  cart = {};
  saveCart();
});

renderCart();