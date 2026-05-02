let cart = JSON.parse(localStorage.getItem("cart")) || [];
let discount = 0;

function save() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function addProduct(name, price, stock) {
  let item = cart.find(i => i.name === name);

  if (item) {
    if (item.qty < stock) {
      item.qty++;
    } else {
      alert("Stock limit reached!");
    }
  } else {
    cart.push({ name, price, qty: 1, stock });
  }

  save();
  render();
}

function changeQty(name, type) {
  let item = cart.find(i => i.name === name);

  if (type === "inc") {
    if (item.qty < item.stock) item.qty++;
    else alert("Stock limit!");
  } else {
    item.qty--;
    if (item.qty <= 0) {
      cart = cart.filter(i => i.name !== name);
    }
  }

  save();
  render();
}

function removeItem(name) {
  cart = cart.filter(i => i.name !== name);
  save();
  render();
}

function clearCart() {
  cart = [];
  discount = 0;
  save();
  render();
}

function applyCoupon() {
  let code = document.getElementById("coupon").value;

  if (code === "SAVE10") {
    discount = 10;
    alert("Coupon Applied!");
  } else {
    discount = 0;
    alert("Invalid Coupon");
  }

  render();
}

function render() {
  let box = document.getElementById("cartBox");
  box.innerHTML = "";

  let subtotal = 0;

  cart.forEach(item => {
    subtotal += item.price * item.qty;

    box.innerHTML += `
      <div class="item">
        <div>
          <b>${item.name}</b> ₹${item.price}
        </div>

        <div class="qty">
          <button onclick="changeQty('${item.name}','dec')">-</button>
          ${item.qty}
          <button onclick="changeQty('${item.name}','inc')">+</button>
          <button onclick="removeItem('${item.name}')">❌</button>
        </div>
      </div>
    `;
  });

  let discountAmt = (subtotal * discount) / 100;
  let total = subtotal - discountAmt;

  document.getElementById("subtotal").innerText = subtotal;
  document.getElementById("discount").innerText = discountAmt;
  document.getElementById("total").innerText = total;
}

render();