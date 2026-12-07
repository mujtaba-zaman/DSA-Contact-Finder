# Contactly — DSA Contact Finder

A clean, responsive contact book that makes beginner DSA ideas visible in a useful little app. It starts with **120 generated demo contacts**. Add your own contacts, search names or numbers, and sort the list A–Z or Z–A. New contacts are saved in your browser on this device.

## Run it

1. Download or clone this repository.
2. Open `index.html` in a browser, or open this folder in VS Code and use the **Live Server** extension.
3. Search for a name/number or use the form to add a contact.

No packages, server, or setup are needed. The browser stores added contacts in local storage.

## DSA concepts

- **Array:** the contact list is an array of objects.
- **Linear search:** `linearSearch` checks each contact for a matching name or phone. Worst case: `O(n)`.
- **Insertion sort:** `insertionSortByName` orders results alphabetically. Worst case: `O(n²)`.

The demo numbers are generated examples and are not intended to represent real people.
