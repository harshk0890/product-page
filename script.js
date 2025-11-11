const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

const mainImage = $("#mainProductImage");
const thumbnailsWrap = $("#thumbnailContainer");
const qty = $("#quantity");
const toast = $("#toast");

const images = {
  black: ["images/image1.avif", "images/image2.avif", "images/image3.avif", "images/image4.avif"],
  silver: ["images/image1.avif", "images/image2.avif", "images/image3.avif", "images/image4.avif"],
  gold: ["images/image1.avif", "images/image2.avif", "images/image3.avif", "images/image4.avif"]
};

// Load thumbnails dynamically
function loadThumbnails(color) {
  thumbnailsWrap.innerHTML = "";
  images[color].forEach((src, index) => {
    const img = document.createElement("img");
    img.src = src;
    img.className = "thumbnail" + (index === 0 ? " active" : "");
    img.onclick = () => {
      mainImage.src = src;
      $$(".thumbnail").forEach(t => t.classList.remove("active"));
      img.classList.add("active");
    };
    thumbnailsWrap.appendChild(img);
  });
  mainImage.src = images[color][0];
}
loadThumbnails("silver");

// Color picker logic
const accent = {
  black: "#3A3A3D",
  silver: "#D0D4D9",
  gold: "#D6A77D"
};
$$(".color-option").forEach(btn => {
  btn.onclick = () => {
    $$(".color-option").forEach(x => x.classList.remove("active"));
    btn.classList.add("active");
    document.documentElement.style.setProperty("--accent", accent[btn.dataset.color]);
    loadThumbnails(btn.dataset.color);
  };
});

// Size selection
$$(".chip").forEach(btn => {
  btn.onclick = () => {
    $$(".chip").forEach(x => x.classList.remove("active"));
    btn.classList.add("active");
  };
});

// Quantity controls
$("#increaseQuantity").onclick = () => qty.value = Math.min(10, +qty.value + 1);
$("#decreaseQuantity").onclick = () => qty.value = Math.max(1, +qty.value - 1);

// Toast notifications
function pop(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 1500);
}

$("#addToCart").onclick = () => pop("Added to cart 🛒");
$("#buyNow").onclick = () => pop("Checking out ⚡");
$("#wishlistBtn").onclick = () => pop("Saved to wishlist ♥");

// Background particles
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
let w, h;

function resize() {
  w = canvas.width = innerWidth;
  h = canvas.height = innerHeight;
}
resize();
window.onresize = resize;

let p = Array.from({ length: 90 }, () => ({
  x: Math.random() * w,
  y: Math.random() * h,
  r: Math.random() * 2 + 1,
  s: Math.random() * 0.6 + 0.2,
  a: Math.random() * 6
}));

function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "white";
  p.forEach(o => {
    o.a += 0.01;
    o.x += Math.cos(o.a) * o.s;
    o.y += Math.sin(o.a) * o.s;
    if (o.x < 0 || o.x > w || o.y < 0 || o.y > h) {
      o.x = Math.random() * w;
      o.y = Math.random() * h;
    }
    ctx.beginPath();
    ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2);
    ctx.fill();
  });
  requestAnimationFrame(draw);
}
// Navbar Toggle (Mobile)
$("#navToggle").onclick = () => {
  $(".nav-links").classList.toggle("show");
};

draw();
