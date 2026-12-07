const contacts = [
  { name: "Ayesha Khan", phone: "0300-1111111" },
  { name: "Bilal Ahmed", phone: "0300-2222222" },
  { name: "Sara Ali", phone: "0300-3333333" },
  { name: "Hamza Noor", phone: "0300-4444444" },
];

function findContact(list, searchName) {
  const target = searchName.trim().toLowerCase();

  for (const contact of list) {
    if (contact.name.toLowerCase() === target) {
      return contact;
    }
  }

  return null;
}

function sortContactsByName(list) {
  const sorted = [...list];

  for (let i = 1; i < sorted.length; i += 1) {
    const current = sorted[i];
    let position = i - 1;

    while (
      position >= 0 &&
      sorted[position].name.localeCompare(current.name) > 0
    ) {
      sorted[position + 1] = sorted[position];
      position -= 1;
    }

    sorted[position + 1] = current;
  }

  return sorted;
}

console.log("All contacts:");
for (const contact of contacts) {
  console.log(`- ${contact.name}: ${contact.phone}`);
}

const searchName = "Sara Ali";
const match = findContact(contacts, searchName);
console.log(`\nSearch for ${searchName}:`);
console.log(match ? `${match.name}: ${match.phone}` : "Contact not found.");

console.log("\nContacts sorted by name:");
for (const contact of sortContactsByName(contacts)) {
  console.log(`- ${contact.name}: ${contact.phone}`);
}
