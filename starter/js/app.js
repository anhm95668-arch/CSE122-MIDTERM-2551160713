// Bài thi CSE122: viết JavaScript tại đây.
const products = {
  1: { name: "Gói Gym Cơ bản", price: 699000 },
  2: { name: "Gói YoGa Thư giãn", price: 799000 },
  3: { name: "Gói PT Cá nhân", price: 1990000 },
};

let cart = JSON.parse(localStorage.getItem("cart")) || {};

const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cart-total");
const clearBtn = document.getElementById("clearCart");
const form = document.getElementById("checkoutForm");

const formatMoney = (n) => n.toLocaleString("vi-VN") + " đ";
