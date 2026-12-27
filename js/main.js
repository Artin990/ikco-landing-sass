"use strict";

//preloader
window.addEventListener("load", () => {
  const preloader = document.querySelector(".preloader");
  setTimeout(() => {
    preloader.classList.add("hidden");
  }, 2000);
});

//cars in fullscreen menu
const cars = [
  {
    id: "soren",
    name: "IKCO Soren Elx 4",
    price: 850000000,
    image: "./assets/images/cars/_iran_khodro_soren_elx_4-removebg-preview.png",
  },
  {
    id: "arisan",
    name: "IKCO Arisan",
    price: 920000000,
    image: "./assets/images/cars/arisan.png",
  },
  {
    id: "reera",
    name: "IKCO Reera",
    price: 1200000000,
    image: "./assets/images/cars/photo1770997513-removebg-preview.png",
  },
  {
    id: "peugeot405",
    name: "Peugeot 405",
    price: 680000000,
    image: "./assets/images/cars/photo1770997122-removebg-preview.png",
  },
  {
    id: "peugeot207",
    name: "Peugeot 207",
    price: 750000000,
    image: "./assets/images/cars/144344989659264606-removebg-preview.png",
  },
];

//open-close menu
const menuBtn = document.querySelector("#menuBtn");
const closeBtn = document.querySelector("#closeBtn");
const menuOverlay = document.querySelector("#menuOverlay");

menuBtn.addEventListener("click", () => {
  menuOverlay.classList.add("active");
  document.body.style.overflow = "hidden";
});

closeBtn.addEventListener("click", () => {
  menuOverlay.classList.remove("active");
  document.body.style.overflow = "";
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menuOverlay.classList.contains("active")) {
    //+ learn from bro code on Youtube
    menuOverlay.classList.remove("active");
    document.body.style.overflow = "";
  }
});

//nav
const navLinks = document.querySelectorAll(".nav-link");
const menuSections = document.querySelectorAll(".menu-section");
const sectionNames = ["models", "buy", "info", "services"];

navLinks.forEach((link, i) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();

    navLinks.forEach((l) => l.classList.remove("active"));
    link.classList.add("active");

    menuSections.forEach((section) => section.classList.remove("active"));
    document
      .getElementById(sectionNames[i] + "-section")
      .classList.add("active"); //+ learn from Youtube short
  });
});

//shop
let cart = [];
const maxItem = 2;

//models
const modelItems = document.querySelectorAll(".model-item");
modelItems.forEach((item, i) => {
  item.addEventListener("click", () => {
    addToCart(cars[i]);
    navLinks[1].click(); //+ learn from Youtube short
  });
});

function addToCart(car) {
  const existingItem = cart.find((item) => item.id === car.id);

  if (existingItem) {
    if (existingItem.quantity < maxItem) {
      existingItem.quantity++;
    } else {
      alert(`حداکثر ${maxItem} عدد از هر خودرو می‌توانید سفارش دهید`);
      return;
    }
  } else {
    cart.push({
      id: car.id,
      name: car.name,
      price: car.price,
      image: car.image,
      quantity: 1,
    });
  }

  updateCart();
}

function removeFromCart(carId) {
  cart = cart.filter((item) => item.id !== carId);
  updateCart();
}

function updateQuantity(carId, count) {
  const item = cart.find((item) => item.id === carId);
  if (!item) return;

  const newQuantity = item.quantity + count;

  if (newQuantity < 1) {
    removeFromCart(carId);
  } else if (newQuantity <= maxItem) {
    item.quantity = newQuantity;
    updateCart();
  } else {
    alert(`حداکثر ${maxItem} عدد از هر خودرو می‌توانید سفارش دهید`);
  }
}

function updateCart() {
  const cartItemsContainer = document.querySelector("#cartItems");
  const cartSummary = document.querySelector("#cartSummary");
  const totalCountEl = document.querySelector("#totalCount");
  const totalPriceEl = document.querySelector("#totalPrice");

  if (cart.length === 0) {
    cartItemsContainer.innerHTML =
      '<p class="empty-cart">هیچ خودرویی انتخاب نشده است</p>';
    cartSummary.style.display = "none";
    return;
  }

  //cart item builder
  cartItemsContainer.innerHTML = "";
  cart.forEach((item) => {
    const div = document.createElement("div"); //+
    div.classList.add("cart-item");
    div.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="cart-item-image" />
      <div class="cart-item-info">
        <h3>${item.name}</h3>
        <p>${formatPrice(item.price)} تومان</p>
      </div>
      <div class="cart-item-quantity">
        <button class="qty-btn minus-btn">
          <i class="bx bx-minus"></i>
        </button>
        <span class="qty-value">${item.quantity}</span>
        <button class="qty-btn plus-btn" ${item.quantity >= maxItem ? "disabled" : ""}>
          <i class="bx bx-plus"></i>
        </button>
      </div>
      <button class="remove-btn del-btn">
        <i class="bx bx-x"></i>
      </button>
    `;

    div
      .querySelector(".minus-btn")
      .addEventListener("click", () => updateQuantity(item.id, -1));
    div
      .querySelector(".plus-btn")
      .addEventListener("click", () => updateQuantity(item.id, 1));
    div
      .querySelector(".del-btn")
      .addEventListener("click", () => removeFromCart(item.id));

    cartItemsContainer.appendChild(div); //+
  });

  //total
  let totalCount = 0;
  let totalPrice = 0;
  cart.forEach((item) => {
    totalCount += item.quantity;
    totalPrice += item.price * item.quantity;
  });

  totalCountEl.textContent = totalCount;
  totalPriceEl.textContent = formatPrice(totalPrice) + " تومان";
  cartSummary.style.display = "block";
}

function formatPrice(price) {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

//continue shopping
const continueBtn = document.getElementById("continueBtn");
continueBtn.addEventListener("click", () => {
  if (cart.length === 0) return;

  let totalPrice = 0;
  let items = "";
  cart.forEach((item) => {
    totalPrice += item.price * item.quantity;
    items += `${item.name} (${item.quantity} عدد)`;
  });

  alert(
    `سفارش شما:${items}مجموع: ${formatPrice(totalPrice)} تومان خرید شما با موفقیت ثبت شد !`,
  );
  cart = [];
  updateCart();
});

//header animation
document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  if (header) {
    setTimeout(() => {
      header.style.animation = "fadeInDown 0.8s ease-out forwards";
    }, 100);
  }
});

//progress bar
window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.body.scrollHeight - window.innerHeight;
  const scrollPercent = (scrollTop / docHeight) * 100;
  const progressBar = document.querySelector(".scroll-progress");
  progressBar.style.width = scrollPercent + "%";
});

//go to top
const goTopBtn = document.querySelector(".goTop");

window.onscroll = function () {
  if (
    document.body.scrollTop > 300 ||
    document.documentElement.scrollTop > 300
  ) {
    goTopBtn.style.display = "block";
  } else {
    goTopBtn.style.display = "none";
  }
};

goTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
