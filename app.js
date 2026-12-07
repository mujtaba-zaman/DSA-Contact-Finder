const firstNames = [
  "Ayesha", "Bilal", "Sara", "Hamza", "Zara", "Danish", "Hira", "Usman",
  "Maham", "Ahmed", "Noor", "Zain", "Iqra", "Fahad", "Maryam", "Omar",
  "Anaya", "Saad", "Fatima", "Rayan",
];
const lastNames = [
  "Khan", "Ahmed", "Ali", "Noor", "Malik", "Sheikh", "Iqbal", "Raza",
  "Hussain", "Abbas", "Qureshi", "Siddiqui", "Farooq", "Baig", "Shah",
  "Javed", "Butt", "Akhtar", "Mirza", "Chaudhry",
];
const phonePrefixes = ["0300", "0301", "0302", "0312", "0321", "0333"];
const storageKey = "contact-finder-contacts-v1";

function makeSampleContacts() {
  return Array.from({ length: 120 }, (_, index) => ({
    id: `sample-${index + 1}`,
    name: `${firstNames[index % firstNames.length]} ${lastNames[Math.floor(index / firstNames.length)]}`,
    phone: `${phonePrefixes[index % phonePrefixes.length]}-${String(1000000 + index * 7919).slice(-7)}`,
  }));
}

function loadContacts() {
  try {
    const saved = localStorage.getItem(storageKey);
    return saved ? JSON.parse(saved) : makeSampleContacts();
  } catch {
    return makeSampleContacts();
  }
}

let contacts = loadContacts();
let query = "";
let sortAscending = true;

function linearSearch(list, value) {
  const target = value.trim().toLocaleLowerCase();
  if (!target) return list;

  const matches = [];
  for (const contact of list) {
    if (`${contact.name} ${contact.phone}`.toLocaleLowerCase().includes(target)) {
      matches.push(contact);
    }
  }
  return matches;
}

function insertionSortByName(list, ascending = true) {
  const sorted = [...list];
  for (let i = 1; i < sorted.length; i += 1) {
    const current = sorted[i];
    let position = i - 1;
    while (
      position >= 0 &&
      sorted[position].name.localeCompare(current.name) * (ascending ? 1 : -1) > 0
    ) {
      sorted[position + 1] = sorted[position];
      position -= 1;
    }
    sorted[position + 1] = current;
  }
  return sorted;
}

function initials(name) {
  return name.split(" ").slice(0, 2).map((part) => part[0]).join("").toUpperCase();
}

function render() {
  const results = insertionSortByName(linearSearch(contacts, query), sortAscending);
  const list = document.querySelector("#contact-list");
  document.querySelector("#contact-count").textContent = contacts.length;
  document.querySelector("#result-count").textContent = `${results.length} ${results.length === 1 ? "contact" : "contacts"}`;
  document.querySelector("#empty-state").hidden = results.length > 0;
  list.innerHTML = results.map((contact) => `
    <article class="contact-card">
      <div class="avatar" aria-hidden="true">${initials(contact.name)}</div>
      <div class="contact-info"><h3>${escapeHtml(contact.name)}</h3><p>${escapeHtml(contact.phone)}</p></div>
      <a class="call-button" href="tel:${escapeHtml(contact.phone.replaceAll("-", ""))}" aria-label="Call ${escapeHtml(contact.name)}">Call</a>
    </article>`).join("");
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}

document.querySelector("#search").addEventListener("input", (event) => {
  query = event.target.value;
  render();
});

document.querySelector("#sort-button").addEventListener("click", (event) => {
  sortAscending = !sortAscending;
  event.currentTarget.querySelector("span:last-child").textContent = sortAscending ? "A–Z" : "Z–A";
  render();
});

document.querySelector("#add-contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const nameInput = document.querySelector("#name");
  const phoneInput = document.querySelector("#phone");
  const name = nameInput.value.trim();
  const phone = phoneInput.value.trim();

  if (contacts.some((contact) => contact.phone.replace(/\D/g, "") === phone.replace(/\D/g, ""))) {
    phoneInput.setCustomValidity("This number is already in your contacts.");
    phoneInput.reportValidity();
    return;
  }

  phoneInput.setCustomValidity("");
  contacts.unshift({ id: `contact-${Date.now()}`, name, phone });
  localStorage.setItem(storageKey, JSON.stringify(contacts));
  event.currentTarget.reset();
  query = "";
  document.querySelector("#search").value = "";
  render();
  nameInput.focus();
});

document.querySelector("#phone").addEventListener("input", (event) => event.target.setCustomValidity(""));
document.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    document.querySelector("#search").focus();
  }
});
render();
