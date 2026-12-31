// مفتاح التخزين في البراوزر 
let CART_STORAGE_KEY = "aura_cart";

// قراءة السلة من localStorage
function getCart() {
  let saved = localStorage.getItem(CART_STORAGE_KEY);
  if (saved) {
    return JSON.parse(saved);
  }
  return [];
}

// حفظ السلة وتحديث الرقم اللي على أيقونة السلة
function saveCart(cart) {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  updateCartBadge();
}

// إضافة منتج للسلة مع الحجم والكمية
function addToCart(productId, size, quantity) {
  let cart = getCart();
  let found = false;

  // نفحص إذا المنتج بنفس الحجم موجود أصلاً بالسلة
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].id === productId && cart[i].size === size) {
      cart[i].qty = cart[i].qty + quantity;
      found = true;
    }
  }

  // إذا مش موجود بنضيفه كعنصر جديد
  if (!found) {
    cart.push({ id: productId, size: size, qty: quantity });
  }

  saveCart(cart);
  showToast("Added to your cart ✓");
}

// تحديث رقم السلة في الهيدر بكل الصفحات
function updateCartBadge() {
  let cart = getCart();
  let totalItems = 0;

  for (let i = 0; i < cart.length; i++) {
    totalItems = totalItems + cart[i].qty;
  }

  let badges = document.querySelectorAll(".badge");
  for (let i = 0; i < badges.length; i++) {
    badges[i].innerText = totalItems;
  }
}

// رسالة صغيرة بتطلع لما نضيف منتج للسلة
function showToast(message) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.classList.add("toast");
    toast.setAttribute("role", "status");
    document.body.appendChild(toast);
  }
  toast.innerText = message;
  toast.classList.add("show");

  setTimeout(function () {
    toast.classList.remove("show");
  }, 1800);
}

// حساب السعر حسب الحجم
function getItemPrice(product, size) {
  if (size === "100 ml") {
    return Math.round(product.price * 1.65);
  } else if (size === "200 ml") {
    return Math.round(product.price * 2.5);
  }
  return product.price;
}

// عرض محتويات صفحة السلة
function renderCartPage() {
  let container = document.querySelector("#cartContent");
  if (!container) return;

  let cart = getCart();
  container.innerHTML = ""; //هاي عشان نفرغ السلة 

  // إذا السلة فاضية
  if (cart.length === 0) {
    let emptyBox = document.createElement("div");
    emptyBox.classList.add("empty-cart");
    emptyBox.innerHTML =
      '<div class="empty-cart-mark">A.</div>' +
      "<h2>Your cart is waiting</h2>" +
      "<p>You have not added any fragrances yet.</p>" +
      '<a class="button add-to-cart-button" href="collection.html">EXPLORE COLLECTION</a>';
    container.appendChild(emptyBox);
    return;
  }

  let layout = document.createElement("div");
  layout.classList.add("cart-layout");

  let list = document.createElement("div");
  list.classList.add("cart-list");

  let total = 0;
  let totalCount = 0;

 // بنعمل بطاقة لكل منتج بالسلة 
  for (let i = 0; i < cart.length; i++) {
    let item = cart[i];
    let product = getProduct(item.id);
    if (!product) continue;

    let price = getItemPrice(product, item.size);
    let lineTotal = price * item.qty;
    total = total + lineTotal;
    totalCount = totalCount + item.qty;

    let article = document.createElement("article");
    article.classList.add("cart-item");

    // الصورة
    let img = document.createElement("img");
    img.setAttribute("src", "../images/" + product.image);
    img.setAttribute("alt", product.name);

    // معلومات المنتج
    let info = document.createElement("div");
    info.classList.add("cart-item-info");

    let title = document.createElement("h2");
    title.innerText = product.name;

    let desc = document.createElement("p");
    desc.innerText = product.description;

    let sizeText = document.createElement("span");
    sizeText.innerText = "Size: " + item.size;

    // أزرار الكمية (+ و -)
    let qtyBox = document.createElement("div");
    qtyBox.classList.add("cart-quantity");

    let minusBtn = document.createElement("button");
    minusBtn.setAttribute("type", "button");
    minusBtn.innerText = "−";
    minusBtn.addEventListener("click", function () {
      let currentCart = getCart();
      currentCart[i].qty = currentCart[i].qty - 1;
      if (currentCart[i].qty <= 0) {
        currentCart.splice(i, 1); // يحذف المنتج إذا صارت الكمية 0
      }
      saveCart(currentCart);
      renderCartPage();
    });

    let qtyNum = document.createElement("span");
    qtyNum.innerText = item.qty;

    let plusBtn = document.createElement("button");
    plusBtn.setAttribute("type", "button");
    plusBtn.innerText = "+";
    plusBtn.addEventListener("click", function () {
      let currentCart = getCart();
      currentCart[i].qty = currentCart[i].qty + 1;
      saveCart(currentCart);
      renderCartPage();
    });

    qtyBox.appendChild(minusBtn);
    qtyBox.appendChild(qtyNum);
    qtyBox.appendChild(plusBtn);

    info.appendChild(title);
    info.appendChild(desc);
    info.appendChild(sizeText);
    info.appendChild(qtyBox);

    // السعر وزر الحذف
    let endBox = document.createElement("div");
    endBox.classList.add("cart-item-end");

    let priceEl = document.createElement("strong");
    priceEl.innerText = "$" + lineTotal;

    let removeBtn = document.createElement("button");
    removeBtn.classList.add("remove-item");
    removeBtn.setAttribute("type", "button");
    removeBtn.innerText = "REMOVE";
    removeBtn.addEventListener("click", function () {
      let currentCart = getCart();
      currentCart.splice(i, 1);
      saveCart(currentCart);
      renderCartPage();
    });

    endBox.appendChild(priceEl);
    endBox.appendChild(removeBtn);

    article.appendChild(img);
    article.appendChild(info);
    article.appendChild(endBox);
    list.appendChild(article);
  }

  // ملخص الطلب (Summary) على الجنب
  let summary = document.createElement("aside");
  summary.classList.add("cart-summary");
  summary.innerHTML =
    '<p class="eyebrow">ORDER SUMMARY</p>' +
    "<h2>Summary</h2>" +
    "<div><span>Items</span><span>" + totalCount + "</span></div>" +
    '<div class="summary-total"><span>Total</span><strong>$' + total + "</strong></div>" +
    '<a class="button add-to-cart-button checkout-link" href="contact.html">CONTINUE TO CONTACT</a>' +
    '<a class="continue-shopping" href="collection.html">← Continue shopping</a>';

  layout.appendChild(list);
  layout.appendChild(summary);
  container.appendChild(layout);
}