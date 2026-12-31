// تشغيل الكود حسب الصفحة المفتوحة هسا
let currentPage = document.body.getAttribute("data-page");

//تحديث عداد السلة في كل الصفحات
updateCartBadge();

// زر القائمةللجوال
let menuBtn = document.querySelector(".menu-toggle");
let mainNav = document.querySelector(".main-nav");
if (menuBtn && mainNav) {
  menuBtn.addEventListener("click", function () {
    mainNav.classList.toggle("open");
    let isOpen = mainNav.classList.contains("open");
    menuBtn.setAttribute("aria-expanded", isOpen);
  });
}

// دالة لبناء كرت المنتج 
function createProductCard(product, isHomePage) {
  let imgPath = isHomePage ? "images/" + product.image : "../images/" + product.image;
  let linkPath = isHomePage ? "html/product.html?id=" + product.id : "product.html?id=" + product.id;

  let card = document.createElement("article");
  card.classList.add("product-card");

  let link = document.createElement("a");
  link.setAttribute("href", linkPath);

  let imgWrap = document.createElement("div");
  imgWrap.classList.add("product-image");

  let img = document.createElement("img");
  img.setAttribute("src", imgPath);
  img.setAttribute("alt", product.name);
  imgWrap.appendChild(img);

  let info = document.createElement("div");
  info.classList.add("product-info");

  let name = document.createElement("h3");
  name.innerText = product.name;

  let price = document.createElement("span");
  price.classList.add("price");
  price.innerText = "$" + product.price;

  info.appendChild(name);
  info.appendChild(price);

  link.appendChild(imgWrap);
  link.appendChild(info);
  card.appendChild(link);

  return card;
}

//  الصفحة الرئيسية (عرض Best Sellers)
if (currentPage === "home") {
  let bestSellerBox = document.querySelector("#bestSeller");
  if (bestSellerBox) {
    for (let i = 0; i < products.length; i++) {
      if (products[i].bestSeller === true) {
        let card = createProductCard(products[i], true);
        bestSellerBox.appendChild(card);
      }
    }
  }
}

// صفحة المجموعة  مع الفلتر والبحث
if (currentPage === "collection") {
  let grid = document.querySelector("#productsGrid");
  let resultCount = document.querySelector("#resultCount");
  let emptyMsg = document.querySelector("#emptyMessage");
  let searchInput = document.querySelector("#productSearch");
  let filterButtons = document.querySelectorAll(".filter");
  let activeFilter = "all";

  function renderCollection() {
    grid.innerHTML = "";
    let searchText = searchInput ? searchInput.value.toLowerCase().trim() : "";
    let shownCount = 0;

    for (let i = 0; i < products.length; i++) {
      let product = products[i];
      let matchesFilter = activeFilter === "all" || product.category === activeFilter;
      let matchesSearch =
        product.name.toLowerCase().indexOf(searchText) !== -1 ||
        product.description.toLowerCase().indexOf(searchText) !== -1;

      if (matchesFilter && matchesSearch) {
        let card = createProductCard(product, false);
        grid.appendChild(card);
        shownCount = shownCount + 1;
      }
    }

    if (resultCount) {
      resultCount.innerText = shownCount + " fragrances";
    }
    if (emptyMsg) {
      emptyMsg.hidden = shownCount > 0;
    }
  }

  // أزرار الفلتر (ALL / FOR HIM / FOR HER)
  for (let i = 0; i < filterButtons.length; i++) {
    filterButtons[i].addEventListener("click", function () {
      for (let j = 0; j < filterButtons.length; j++) {
        filterButtons[j].classList.remove("active");
      }
      this.classList.add("active");
      activeFilter = this.getAttribute("data-filter");
      renderCollection();
    });
  }

  // مربع البحث
  if (searchInput) {
    searchInput.addEventListener("input", renderCollection);
  }

  renderCollection();
}

//  صفحة تفاصيل المنتج (Product)
if (currentPage === "product") {
  let params = new URLSearchParams(window.location.search);
  let productId = params.get("id");
  let product = getProduct(productId);

  
  if (!product) {
    product = products[0];
  }

  let selectedSize = "50 ml";
  let quantity = 1;

  let imgEl = document.querySelector("#productImage");
  let nameEl = document.querySelector("#productName");
  let priceEl = document.querySelector("#productPrice");
  let descEl = document.querySelector("#productDescription");
  let notesBox = document.querySelector("#productNotes");
  let qtyEl = document.querySelector("#quantity");
  let minusBtn = document.querySelector("#minus");
  let plusBtn = document.querySelector("#plus");
  let addCartBtn = document.querySelector("#addCart");
  let sizeButtons = document.querySelectorAll(".size-option");

  if (imgEl) {
    imgEl.setAttribute("src", "../images/" + product.image);
    imgEl.setAttribute("alt", product.name);
  }
  if (nameEl) nameEl.innerText = product.name;
  if (priceEl) priceEl.innerText = "$" + getItemPrice(product, selectedSize);
  if (descEl) descEl.innerText = product.description;

  // عرض نوتات العطر
  if (notesBox) {
    notesBox.innerHTML = "";
    for (let i = 0; i < product.notes.length; i++) {
      let note = document.createElement("span");
      note.classList.add("note-tag");
      note.innerText = product.notes[i];
      notesBox.appendChild(note);
    }
  }

  // أزرار اختيار الحجم وتحديث السعر
  for (let i = 0; i < sizeButtons.length; i++) {
    sizeButtons[i].addEventListener("click", function () {
      for (let j = 0; j < sizeButtons.length; j++) {
        sizeButtons[j].classList.remove("active");
      }
      this.classList.add("active");
      selectedSize = this.getAttribute("data-size");
      if (priceEl) {
        priceEl.innerText = "$" + getItemPrice(product, selectedSize);
      }
    });
  }

  // أزرار زيادة او نقص الكمية
  if (minusBtn && qtyEl) {
    minusBtn.addEventListener("click", function () {
      if (quantity > 1) {
        quantity = quantity - 1;
        qtyEl.innerText = quantity;
      }
    });
  }

  if (plusBtn && qtyEl) {
    plusBtn.addEventListener("click", function () {
      quantity = quantity + 1;
      qtyEl.innerText = quantity;
    });
  }

  // زر الإضافة للسلة
  if (addCartBtn) {
    addCartBtn.addEventListener("click", function () {
      addToCart(product.id, selectedSize, quantity);
    });
  }
}

//  صفحة السلة Cart
if (currentPage === "cart") {
  renderCartPage();
}

//  صفحة التواصل Contact
if (currentPage === "contact") {
  let form = document.querySelector("#contactForm");
  let formMessage = document.querySelector("#formMessage");

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (formMessage) {
        formMessage.innerText = "Thank you! Your message has been sent.";
      }
      form.reset();
    });
  }
}