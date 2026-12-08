const menuItems = [
  { name: "Classic Tiramisu", price: 465, category: "tiramisu", group: "Tiramisu" },
  { name: "Nutella Tiramisu", price: 500, category: "tiramisu", group: "Tiramisu" },
  { name: "Kinder Bueno Tiramisu", price: 525, category: "tiramisu", group: "Tiramisu" },
  { name: "Milo Tiramisu", price: 500, category: "tiramisu", group: "Tiramisu" },
  { name: "Salted Caramel Tiramisu", price: 480, category: "tiramisu", group: "Tiramisu" },
  { name: "Pistachio Tiramisu", price: 500, category: "tiramisu", group: "Tiramisu" },
  { name: "Matcha Berry Tiramisu", price: 500, category: "tiramisu", group: "Tiramisu" },
  { name: "Biscoff Tiramisu", price: 500, category: "tiramisu", group: "Tiramisu" },
  { name: "Matcha Misu Latte", price: 420, category: "coffee", group: "On-the-top lattes" },
  { name: "Tira-MISS-U Latte", price: 420, category: "coffee", group: "On-the-top lattes" },
  { name: "Fudgy Brownie (GF)", price: 280, category: "desserts", group: "Bakes" },
  { name: "Brookie", price: 300, category: "desserts", group: "Bakes" },
  { name: "Misu Bytes", price: 380, category: "desserts", group: "Bakes" },
  { name: "Misu Tres Leches", price: 400, category: "desserts", group: "Bakes" },
  { name: "Baddie Brookie Sundae", price: 420, category: "desserts", group: "Soft serves", description: "Hot in-house brookie, cold coffee soft serve and warm chocolate ganache." },
  { name: "The Misu Soft", price: 450, category: "desserts", group: "Soft serves", description: "Cold coffee soft serve and mascarpone cream on a mini tiramisu piece." },
  { name: "Nutella Cookie Swirl", price: 400, category: "desserts", group: "Soft serves", description: "Cold coffee soft serve topped with a Nutella cookie." },
  { name: "Kinder Bueno Scoopable Cookie Swirl", price: 500, category: "desserts", group: "Scoopable cookie swirls", description: "Warm, gooey cookie with Kinder Bueno and silky white chocolate sauce." },
  { name: "Ferrero Rocher Scoopable Cookie Swirl", price: 500, category: "desserts", group: "Scoopable cookie swirls", description: "Warm, gooey cookie with Ferrero Rocher and rich milk chocolate sauce." },
  { name: "Milk Chocolate Molten Cookie", price: 420, category: "desserts", group: "Molten cookies", description: "Chocolate-loaded cookie over vanilla ice cream with chocolate drizzle." },
  { name: "Tira-misu Molten Cookie", price: 450, category: "desserts", group: "Molten cookies", description: "Tiramisu meets molten cookie - rich and creamy." },
  { name: "Bueno Molten Cookie", price: 460, category: "desserts", group: "Molten cookies", description: "Gooey Bueno white chocolate cookie served warm over vanilla ice cream." },
  { name: "Biscoff Molten Cookie", price: 440, category: "desserts", group: "Molten cookies", description: "Warm, gooey cookie with caramelised Biscoff." },
  { name: "House Cold Coffee", price: 250, category: "coffee", group: "Iced coffees" },
  { name: "Iced Brown Butter", price: 300, category: "coffee", group: "Iced coffees" },
  { name: "Iced Salted Caramel Foam Top", price: 320, category: "coffee", group: "Iced coffees" },
  { name: "Iced Vanilla Bean", price: 300, category: "coffee", group: "Iced coffees" },
  { name: "Iced Hazelnut Mocha", price: 320, category: "coffee", group: "Iced coffees" },
  { name: "Iced Matcha Latte", price: 300, category: "other-drinks", group: "Iced matcha" },
  { name: "Strawberry Cold Foam Matcha", price: 320, category: "other-drinks", group: "Iced matcha" },
  { name: "White Vanilla Cloud Matcha", price: 320, category: "other-drinks", group: "Iced matcha" },
  { name: "Salted Caramel Foam Top Matcha", price: 320, category: "other-drinks", group: "Iced matcha" },
  { name: "Ube Cold Foam Matcha", price: 350, category: "other-drinks", group: "Iced matcha" },
  { name: "Latte", price: 230, category: "coffee", group: "Hot coffees" },
  { name: "Cappuccino", price: 220, category: "coffee", group: "Hot coffees" },
  { name: "Mocha", price: 280, category: "coffee", group: "Hot coffees" },
  { name: "Americano", price: 200, category: "coffee", group: "Hot coffees" },
  { name: "House Cold Brew", price: 250, category: "coffee", group: "Cold brews" },
  { name: "Vietnamese Cold Brew", price: 280, category: "coffee", group: "Cold brews" },
  { name: "Vanilla Cold Foam Cold Brew", price: 290, category: "coffee", group: "Cold brews" },
  { name: "Pineapple Chili Picante", price: 280, category: "other-drinks", group: "Refreshers" },
  { name: "Apple Mint Iced Tea", price: 250, category: "other-drinks", group: "Refreshers" }
];

const menuGrid = document.getElementById("menuGrid");
const menuCount = document.getElementById("menuCount");
const filterButtons = [...document.querySelectorAll(".filter-button")];

function renderMenu(filter = "all") {
  const filtered = filter === "all" ? menuItems : menuItems.filter(item => item.category === filter);
  menuGrid.innerHTML = filtered.map(item => `
    <article class="menu-card">
      <div class="menu-card-top">
        <span class="menu-category">${item.group}</span>
        <span class="menu-price">₹${item.price}</span>
      </div>
      <div>
        <h3 class="menu-name">${item.name}</h3>
        ${item.description ? `<p class="menu-description">${item.description}</p>` : ""}
      </div>
    </article>
  `).join("");
  menuCount.textContent = `${filtered.length} menu ${filtered.length === 1 ? "pick" : "picks"}`;
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    renderMenu(button.dataset.filter);
  });
});
renderMenu();

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
}));

const enquiryForm = document.getElementById("enquiryForm");
const messageOutput = document.getElementById("messageOutput");
const messagePreview = document.getElementById("messagePreview");
const copyMessage = document.getElementById("copyMessage");
const copyStatus = document.getElementById("copyStatus");

enquiryForm.addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("visitorName").value.trim();
  const topic = document.getElementById("enquiryType").value;
  const message = document.getElementById("enquiryMessage").value.trim();
  if (!name || !message) return;
  messagePreview.value = `Hi Mr Misu! My name is ${name}.\n\nI'm getting in touch about: ${topic}.\n\n${message}\n\nThank you!`;
  messageOutput.hidden = false;
  copyStatus.textContent = "";
  messageOutput.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

copyMessage.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(messagePreview.value);
    copyStatus.textContent = "Copied! You can paste this into your Instagram message.";
  } catch (error) {
    messagePreview.focus();
    messagePreview.select();
    copyStatus.textContent = "Select and copy the message above, then paste it into Instagram.";
  }
});
