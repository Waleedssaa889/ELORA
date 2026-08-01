const departments = [
  { id: "pilates", name: "البيلاتس", description: "اشتراكات متنوعة تناسب عدد الحصص الذي تختارينه." },
  { id: "yoga", name: "اليوغا", description: "جلسات للحركة والتنفس والمرونة والاسترخاء." },
  { id: "nails", name: "الأظافر", description: "خدمات جل وتركيب وتمديد وإعادة تعبئة الأظافر." },
  { id: "massage", name: "المساج", description: "جلسات للاسترخاء والعناية بالجسم." },
  { id: "moroccan", name: "الحمام المغربي", description: "طقوس تنظيف وتقشير وعناية متكاملة." },
  { id: "hair", name: "الشعر", description: "قص وتسريح وصبغات وعلاجات للشعر." }
];

const pilatesPackages = [
  { id: "pilates-40", name: "اشتراك 40 كلاس", classes: 40, price: 4000, description: "الخيار الأفضل للالتزام طويل المدى.", featured: true },
  { id: "pilates-20", name: "اشتراك 20 كلاس", classes: 20, price: 2400, description: "باقة متوازنة للممارسة المنتظمة." },
  { id: "pilates-10", name: "اشتراك 10 كلاسات", classes: 10, price: 1300, description: "مناسبة لبناء روتين رياضي ثابت." },
  { id: "pilates-5", name: "اشتراك 5 كلاسات", classes: 5, price: 700, description: "بداية مرنة لتجربة البيلاتس." },
  { id: "pilates-1", name: "سنقل كلاس", classes: 1, price: 150, description: "حصة واحدة لتجربة التمرين." }
];

const services = {
  yoga: {
    title: "خدمات اليوغا",
    description: "اختاري جلسة اليوغا المناسبة لمستواكِ وهدفكِ.",
    items: [
      { id: "yoga-single", name: "جلسة يوغا", price: 180, duration: "60 دقيقة", description: "جلسة يوغا حسب المستوى والاحتياج." },
      { id: "yoga-stretch", name: "يوغا المرونة", price: 120, duration: "50 دقيقة", description: "تمارين هادئة لتحسين المرونة ومدى الحركة." },
      { id: "yoga-relax", name: "يوغا الاسترخاء", price: 120, duration: "50 دقيقة", description: "تنفس وحركة لطيفة للمساعدة على التهدئة." }
    ]
  },
  nails: {
    title: "خدمات الأظافر",
    description: "خدمات جل وتركيب وتمديد وإعادة تعبئة الأظافر.",
    items: [
      { id: "gel-extension-regular", name: "جل اكستنشين عادي", price: 300, description: "تركيب جل اكستنشين بالمظهر العادي." },
      { id: "gel-extension-french", name: "جل اكستنشين فرنسي", price: 350, description: "تركيب جل اكستنشين بتصميم فرنسي." },
      { id: "hard-gel-french", name: "جل هارد فرنسي", price: 400, description: "تطبيق جل هارد بتصميم فرنسي." },
      { id: "gel-x", name: "جل اكس", price: 250, description: "تركيب أظافر بتقنية جل اكس." },
      { id: "biab-regular", name: "بياب عادي", price: 300, description: "تقوية وتنسيق الأظافر باستخدام البياب العادي." },
      { id: "biab-french", name: "بياب فرنسي", price: 500, description: "تقوية الأظافر بالبياب مع تصميم فرنسي." },
      { id: "gel-color-cleaning", name: "لون جل مع تنظيف", price: 150, description: "تنظيف الأظافر وتطبيق لون جل." },
      { id: "single-gel-nail-refill", name: "تعديل أو إعادة تعبئة ظفر واحد جل", price: 30, description: "تعديل أو إعادة تعبئة ظفر جل واحد." },
      { id: "gel-extension-refill", name: "إعادة تعبئة جل اكستنشن (شامل التنظيف)", price: 150, description: "إعادة تعبئة جل اكستنشن مع تنظيف الأظافر." },
      { id: "ready-nails-regular", name: "تركيب أظافر جاهزة مع لون عادي", price: 130, description: "تركيب أظافر جاهزة مع تطبيق لون عادي." },
      { id: "ready-nails-gel", name: "تركيب أظافر جاهزة مع لون جل", price: 160, description: "تركيب أظافر جاهزة مع تطبيق لون جل." }
    ]
  },
  massage: {
    title: "خدمات المساج",
    description: "جلسات متنوعة للاسترخاء والعناية بالجسم.",
    items: [
      { id: "relax-massage", name: "مساج استرخائي", price: 250, duration: "60 دقيقة", description: "حركات هادئة للمساعدة على الاسترخاء." },
      { id: "deep-massage", name: "مساج عميق", price: 300, duration: "60 دقيقة", description: "ضغط أعمق على مناطق الشد العضلي." },
      { id: "hot-stone", name: "مساج الأحجار الساخنة", price: 350, duration: "75 دقيقة", description: "جلسة استرخاء باستخدام أحجار دافئة." },
      { id: "back-massage", name: "مساج الظهر والكتفين", price: 160, duration: "30 دقيقة", description: "جلسة مركزة للظهر والرقبة والكتفين." }
    ]
  },
  moroccan: {
    title: "خدمات الحمام المغربي",
    description: "طقوس عناية وتنظيف وتقشير تمنح الجسم إحساسًا بالانتعاش.",
    items: [
      { id: "moroccan-basic", name: "حمام مغربي كلاسيك", price: 250, duration: "60 دقيقة", description: "صابون مغربي وتبخير وتقشير وترطيب." },
      { id: "moroccan-royal", name: "حمام مغربي ملكي", price: 400, duration: "90 دقيقة", description: "حمام مغربي مع ماسك للجسم وترطيب فاخر." },
      { id: "moroccan-bride", name: "حمام العروس", price: 550, duration: "120 دقيقة", description: "تقشير وعناية مكثفة وماسكات وترطيب كامل." },
      { id: "body-scrub", name: "تقشير وترطيب الجسم", price: 220, duration: "50 دقيقة", description: "تقشير لطيف يتبعه ترطيب للجسم." }
    ]
  },
  hair: {
    title: "خدمات الشعر",
    description: "اختاري من خدمات القص والتسريح والصبغات والعلاجات.",
    items: [
      { id: "hair-cut", name: "قص الشعر", price: 150, duration: "45 دقيقة", description: "قص وتنسيق بما يناسب شكل الوجه." },
      { id: "blow-dry", name: "استشوار وتسريح", price: 120, duration: "45 دقيقة", description: "تجفيف وتسريح يومي أنيق." },
      { id: "hair-style", name: "تسريحة مناسبة", price: 280, duration: "75 دقيقة", description: "تسريحة مخصصة للحفلات والمناسبات." },
      { id: "hair-color", name: "صبغة شعر كاملة", price: 450, duration: "150 دقيقة", description: "صبغة كاملة، والسعر النهائي حسب طول وكثافة الشعر." },
      { id: "hair-treatment", name: "علاج وترطيب الشعر", price: 220, duration: "60 دقيقة", description: "جلسة عناية وترطيب للشعر الجاف والمتعب." }
    ]
  }
};

let cart = JSON.parse(localStorage.getItem("womenSalonCart") || "[]");

const departmentsGrid = document.getElementById("departmentsGrid");
const packagesGrid = document.getElementById("packagesGrid");
const servicesSection = document.getElementById("servicesSection");
const servicesGrid = document.getElementById("servicesGrid");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const bookingTotal = document.getElementById("bookingTotal");
const toast = document.getElementById("toast");

function money(value) {
  return new Intl.NumberFormat("ar-SA").format(value);
}

function renderDepartments() {
  departmentsGrid.innerHTML = departments.map(department => `
    <article class="department-card">
      <span class="department-number">${String(departments.indexOf(department) + 1).padStart(2, "0")}</span>
      <h3>${department.name}</h3>
      <p>${department.description}</p>
      <button type="button" data-department="${department.id}">${department.id === "pilates" ? "عرض الاشتراكات" : "عرض الخدمات"}</button>
    </article>
  `).join("");
}

function renderPackages() {
  packagesGrid.innerHTML = pilatesPackages.map(item => `
    <article class="package-card ${item.featured ? "featured" : ""}">
      ${item.featured ? '<span class="popular-badge">الأوفر</span>' : ""}
      <span class="package-label">PILATES</span>
      <h3>${item.name}</h3>
      <p>${item.description}</p>
      <div class="package-price">${money(item.price)} <small>ر.س</small></div>
      <span class="per-class">${item.classes === 1 ? "حصة واحدة" : `${money(Math.round(item.price / item.classes))} ر.س تقريبًا للحصة`}</span>
      <button type="button" data-add-package="${item.id}">اختيار الباقة</button>
    </article>
  `).join("");
}

function showDepartment(id) {
  if (id === "pilates") {
    document.getElementById("pilates").scrollIntoView({ behavior: "smooth" });
    return;
  }
  const department = departments.find(item => item.id === id);
  const group = services[id];
  if (!department || !group) return;
  document.getElementById("servicesLabel").textContent = department.name;
  document.getElementById("servicesTitle").textContent = group.title;
  document.getElementById("servicesDescription").textContent = group.description;
  servicesGrid.innerHTML = group.items.map(item => `
    <article class="service-card">
      <span class="service-label">ELORA</span>
      <h3>${item.name}</h3>
      <p>${item.description}</p>
      <div class="service-meta"><strong>${money(item.price)} ر.س</strong>${item.duration ? `<span>${item.duration}</span>` : ""}</div>
      <button type="button" data-add-service="${id}:${item.id}">إضافة إلى الحجز</button>
    </article>
  `).join("");
  servicesSection.classList.add("visible");
  servicesSection.scrollIntoView({ behavior: "smooth" });
}

function addToCart(item) {
  const existing = cart.find(entry => entry.id === item.id);
  if (existing) existing.quantity += 1;
  else cart.push({ ...item, quantity: 1 });
  persistCart();
  showToast(`تمت إضافة ${item.name} إلى السلة`);
}

function persistCart() {
  localStorage.setItem("womenSalonCart", JSON.stringify(cart));
  renderCart();
}

function getTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = getTotal();
  cartCount.textContent = count;
  cartTotal.textContent = money(total);
  bookingTotal.textContent = money(total);
  if (!cart.length) {
    cartItems.innerHTML = '<div class="cart-empty">السلة فارغة. اختاري خدمة أو اشتراكًا أولًا.</div>';
    return;
  }
  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div><strong>${item.name}</strong><small>${money(item.price)} ر.س × ${item.quantity}</small></div>
      <button class="remove-button" type="button" data-remove="${item.id}">حذف</button>
    </div>
  `).join("");
}

function openModal(id) {
  document.getElementById(id).classList.add("show");
  document.getElementById(id).setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeModal(id) {
  document.getElementById(id).classList.remove("show");
  document.getElementById(id).setAttribute("aria-hidden", "true");
  if (!document.querySelector(".modal.show")) document.body.classList.remove("modal-open");
}

let toastTimer;
function showToast(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("show");
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

departmentsGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-department]");
  if (button) showDepartment(button.dataset.department);
});

packagesGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-add-package]");
  if (!button) return;
  const item = pilatesPackages.find(packageItem => packageItem.id === button.dataset.addPackage);
  addToCart({ id: item.id, name: item.name, price: item.price, type: "اشتراك بيلاتس" });
});

servicesGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-add-service]");
  if (!button) return;
  const [departmentId, itemId] = button.dataset.addService.split(":");
  const item = services[departmentId].items.find(service => service.id === itemId);
  addToCart({ id: item.id, name: item.name, price: item.price, type: departments.find(d => d.id === departmentId).name });
});

cartItems.addEventListener("click", event => {
  const button = event.target.closest("[data-remove]");
  if (!button) return;
  cart = cart.filter(item => item.id !== button.dataset.remove);
  persistCart();
});

document.getElementById("openCartButton").addEventListener("click", () => openModal("cartModal"));
document.getElementById("checkoutButton").addEventListener("click", () => {
  if (!cart.length) return showToast("أضيفي خدمة أو اشتراكًا أولًا");
  closeModal("cartModal");
  openModal("bookingModal");
});

document.getElementById("backToDepartments").addEventListener("click", () => {
  servicesSection.classList.remove("visible");
  document.getElementById("departments").scrollIntoView({ behavior: "smooth" });
});

document.querySelectorAll("[data-close]").forEach(element => {
  element.addEventListener("click", () => closeModal(element.dataset.close));
});

document.getElementById("bookingForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.replace(/\s/g, "");
  const date = document.getElementById("bookingDate").value;
  const time = document.getElementById("bookingTime").value;
  if (!/^05\d{8}$/.test(phone)) return showToast("أدخلي رقم جوال سعودي صحيحًا يبدأ بـ 05");
  const reference = `WT-${Date.now().toString().slice(-6)}`;
  document.getElementById("successMessage").textContent = `شكرًا ${name}. موعدك بتاريخ ${date} في ${time}. رقم الحجز: ${reference}`;
  cart = [];
  persistCart();
  event.target.reset();
  closeModal("bookingModal");
  openModal("successModal");
});

const today = new Date();
today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
document.getElementById("bookingDate").min = today.toISOString().split("T")[0];

document.getElementById("menuButton").addEventListener("click", () => {
  document.getElementById("mainNav").classList.toggle("open");
});
document.querySelectorAll("nav a").forEach(link => link.addEventListener("click", () => document.getElementById("mainNav").classList.remove("open")));

document.addEventListener("keydown", event => {
  if (event.key === "Escape") document.querySelectorAll(".modal.show").forEach(modal => closeModal(modal.id));
});

document.getElementById("currentYear").textContent = new Date().getFullYear();
renderDepartments();
renderPackages();
renderCart();
