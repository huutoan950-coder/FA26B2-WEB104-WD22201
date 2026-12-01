const CART_STORAGE_KEY = "pulsepods_cart_v1";

let currentSlide = 0;
let activeCategory = "all";
let searchKeyword = "";
let sortOrder = "default";
let cart = loadCart();

const slideImg = document.getElementById("slideImg");
const slideTag = document.getElementById("slideTag");
const slideTitle = document.getElementById("slideTitle");
const slideDesc = document.getElementById("slideDesc");
const slideDots = document.getElementById("slideDots");
const prevSlideBtn = document.getElementById("prevSlideBtn");
const nextSlideBtn = document.getElementById("nextSlideBtn");

const productGrid = document.getElementById("productGrid");
const categoryTabs = document.querySelectorAll(".tab-btn");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");

const cartDrawer = document.getElementById("cartDrawer");
const openCartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartItemsList = document.getElementById("cartItemsList");
const cartCountEl = document.getElementById("cartCount");
const cartTotalPriceEl = document.getElementById("cartTotalPrice");
const clearCartBtn = document.getElementById("clearCartBtn");

const detailModal = document.getElementById("detailModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalGroup = document.getElementById("modalGroup");
const modalDesc = document.getElementById("modalDesc");
const modalPrice = document.getElementById("modalPrice");
const modalAddBtn = document.getElementById("modalAddBtn");

const consultForm = document.getElementById("consultForm");
const fullNameInput = document.getElementById("fullName");
const phoneInput = document.getElementById("phoneInput");
const emailInput = document.getElementById("emailInput");
const nameError = document.getElementById("nameError");
const phoneError = document.getElementById("phoneError");
const emailError = document.getElementById("emailError");
const formSuccess = document.getElementById("formSuccess");

function formatVND(amount) {
  return amount.toLocaleString("vi-VN") + "đ";
}

function attachImageFallback(imgEl) {
  imgEl.onerror = () => {
    if (imgEl.src !== FALLBACK_IMAGE) {
      imgEl.src = FALLBACK_IMAGE;
    } else {
      imgEl.style.display = "none";
    }
  };
}

function renderSlide(index) {
  currentSlide = (index + slidesData.length) % slidesData.length;
  const item = slidesData[currentSlide];
  slideImg.style.display = "block";
  slideImg.src = item.image || FALLBACK_IMAGE;
  slideImg.alt = item.title;
  attachImageFallback(slideImg);

  slideTag.textContent = item.tag;
  slideTitle.textContent = item.title;
  slideDesc.textContent = item.desc;

  const dots = slideDots.querySelectorAll(".dot-btn");
  dots.forEach((dot, idx) => {
    dot.classList.toggle("active", idx === currentSlide);
  });
}

function initSliderDots() {
  slideDots.innerHTML = "";
  slidesData.forEach((_, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "dot-btn";
    btn.addEventListener("click", () => renderSlide(idx));
    slideDots.appendChild(btn);
  });
}

function getFilteredProducts() {
  let list = productsData.slice();

  if (activeCategory !== "all") {
    list = list.filter((item) => item.category === activeCategory);
  }

  if (searchKeyword.trim() !== "") {
    const key = searchKeyword.trim().toLowerCase();
    list = list.filter((item) => item.name.toLowerCase().includes(key));
  }

  if (sortOrder === "asc") {
    list.sort((a, b) => a.price - b.price);
  } else if (sortOrder === "desc") {
    list.sort((a, b) => b.price - a.price);
  }

  return list;
}

function renderProducts() {
  const list = getFilteredProducts();
  productGrid.innerHTML = "";

  if (list.length === 0) {
    productGrid.innerHTML = "<p>Không tìm thấy sản phẩm phù hợp.</p>";
    return;
  }

  list.forEach((product) => {
    const card = document.createElement("div");
    card.className = "product-card";

    const specText = document.createElement("p");
    specText.className = "product-quick-spec";
    specText.textContent = product.shortSpec;

    card.addEventListener("mouseover", () => {
      specText.textContent = product.description;
    });

    card.addEventListener("mouseout", () => {
      specText.textContent = product.shortSpec;
    });

    card.innerHTML = `
      <div class="thumb-wrap">
        <img class="product-thumb" src="${product.image || FALLBACK_IMAGE}" alt="${product.name}" />
      </div>
      <div class="product-body">
        <span class="product-badge">${product.categoryLabel}</span>
        <h3 class="product-title">${product.name}</h3>
        <div class="product-price">${formatVND(product.price)}</div>
        <div class="card-actions">
          <button type="button" class="btn-outline detail-btn">Xem chi tiết</button>
          <button type="button" class="btn-main add-btn">Thêm giỏ</button>
        </div>
      </div>
    `;

    const thumbEl = card.querySelector(".product-thumb");
    attachImageFallback(thumbEl);

    const bodyEl = card.querySelector(".product-body");
    const titleEl = card.querySelector(".product-title");
    bodyEl.insertBefore(specText, titleEl.nextSibling);

    card
      .querySelector(".detail-btn")
      .addEventListener("click", () => openProductModal(product));
    card
      .querySelector(".add-btn")
      .addEventListener("click", () => addToCart(product.id));

    productGrid.appendChild(card);
  });
}

function openProductModal(product) {
  modalImg.style.display = "block";
  modalImg.src = product.image || FALLBACK_IMAGE;
  modalImg.alt = product.name;
  attachImageFallback(modalImg);

  modalTitle.textContent = product.name;
  modalGroup.textContent = "Nhóm: " + product.categoryLabel;
  modalDesc.textContent = product.description;
  modalPrice.textContent = formatVND(product.price);
  modalAddBtn.onclick = () => {
    addToCart(product.id);
    detailModal.classList.add("hidden");
  };
  detailModal.classList.remove("hidden");
}

function closeProductModal() {
  detailModal.classList.add("hidden");
  modalImg.removeAttribute("src");
  modalImg.alt = "";
}

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveCart() {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
}

function addToCart(productId) {
  const product = productsData.find((p) => p.id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      qty: 1,
    });
  }

  saveCart();
  renderCart();
}

function changeItemQty(productId, delta) {
  const target = cart.find((item) => item.id === productId);
  if (!target) return;

  target.qty += delta;
  if (target.qty <= 0) {
    cart = cart.filter((item) => item.id !== productId);
  }

  saveCart();
  renderCart();
}

function removeCartItem(productId) {
  cart = cart.filter((item) => item.id !== productId);
  saveCart();
  renderCart();
}

function renderCart() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalMoney = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartCountEl.textContent = totalQty;
  cartTotalPriceEl.textContent = formatVND(totalMoney);

  if (cart.length === 0) {
    cartItemsList.innerHTML = "<p>Giỏ hàng đang trống.</p>";
    return;
  }

  cartItemsList.innerHTML = "";
  cart.forEach((item) => {
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <div>
        <div><strong>${item.name}</strong></div>
        <div>${formatVND(item.price)}</div>
      </div>
      <div class="qty-box">
        <button type="button" class="qty-btn minus-btn">-</button>
        <span>${item.qty}</span>
        <button type="button" class="qty-btn plus-btn">+</button>
        <button type="button" class="remove-btn">Xóa</button>
      </div>
    `;

    row
      .querySelector(".minus-btn")
      .addEventListener("click", () => changeItemQty(item.id, -1));
    row
      .querySelector(".plus-btn")
      .addEventListener("click", () => changeItemQty(item.id, 1));
    row
      .querySelector(".remove-btn")
      .addEventListener("click", () => removeCartItem(item.id));

    cartItemsList.appendChild(row);
  });
}

function validateForm() {
  let valid = true;
  nameError.textContent = "";
  phoneError.textContent = "";
  emailError.textContent = "";
  formSuccess.textContent = "";
  fullNameInput.classList.remove("invalid");
  phoneInput.classList.remove("invalid");
  emailInput.classList.remove("invalid");

  const nameVal = fullNameInput.value.trim();
  const phoneVal = phoneInput.value.trim();
  const emailVal = emailInput.value.trim();

  if (nameVal === "") {
    nameError.textContent = "Vui lòng nhập họ và tên.";
    fullNameInput.classList.add("invalid");
    valid = false;
  }

  const phoneRegex = /^0\d{9}$/;
  if (phoneVal === "") {
    phoneError.textContent = "Vui lòng nhập số điện thoại.";
    phoneInput.classList.add("invalid");
    valid = false;
  } else if (!phoneRegex.test(phoneVal)) {
    phoneError.textContent =
      "Số điện thoại phải gồm 10 chữ số và bắt đầu bằng 0.";
    phoneInput.classList.add("invalid");
    valid = false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (emailVal === "") {
    emailError.textContent = "Vui lòng nhập email.";
    emailInput.classList.add("invalid");
    valid = false;
  } else if (!emailRegex.test(emailVal)) {
    emailError.textContent = "Định dạng email chưa hợp lệ.";
    emailInput.classList.add("invalid");
    valid = false;
  }

  return valid;
}

function startCountdown() {
  let remainSeconds = 2 * 3600 + 15 * 60 + 40;
  const countdownText = document.getElementById("countdownText");

  function tick() {
    const h = String(Math.floor(remainSeconds / 3600)).padStart(2, "0");
    const m = String(Math.floor((remainSeconds % 3600) / 60)).padStart(2, "0");
    const s = String(remainSeconds % 60).padStart(2, "0");
    countdownText.textContent = `${h}:${m}:${s}`;
    if (remainSeconds > 0) {
      remainSeconds -= 1;
    } else {
      remainSeconds = 2 * 3600;
    }
  }

  tick();
  setInterval(tick, 1000);
}

prevSlideBtn.addEventListener("click", () => renderSlide(currentSlide - 1));
nextSlideBtn.addEventListener("click", () => renderSlide(currentSlide + 1));

categoryTabs.forEach((btn) => {
  btn.addEventListener("click", () => {
    categoryTabs.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.category;
    renderProducts();
  });
});

searchInput.addEventListener("input", (e) => {
  searchKeyword = e.target.value;
  renderProducts();
});

sortSelect.addEventListener("change", (e) => {
  sortOrder = e.target.value;
  renderProducts();
});

openCartBtn.addEventListener("click", () =>
  cartDrawer.classList.remove("hidden"),
);
closeCartBtn.addEventListener("click", () =>
  cartDrawer.classList.add("hidden"),
);
cartDrawer.addEventListener("click", (e) => {
  if (e.target === cartDrawer) {
    cartDrawer.classList.add("hidden");
  }
});

clearCartBtn.addEventListener("click", () => {
  cart = [];
  saveCart();
  renderCart();
});

closeModalBtn.addEventListener("click", closeProductModal);
detailModal.addEventListener("click", (e) => {
  if (e.target === detailModal) {
    closeProductModal();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeProductModal();
    cartDrawer.classList.add("hidden");
  }
});

consultForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (validateForm()) {
    formSuccess.textContent = "Đăng ký thành công, chúng tôi sẽ liên hệ sớm.";
    consultForm.reset();
  }
});

initSliderDots();
renderSlide(0);
renderProducts();
renderCart();
startCountdown();
