# DSA: Contact Finder

A tiny contact book that demonstrates two common data structure and algorithm ideas without extra libraries.

## Concepts

- **Array:** contacts are kept in a simple list.
- **Linear search:** check each contact until the name matches. For `n` contacts, the worst case takes `O(n)` checks.
- **Insertion sort:** build a sorted list by inserting each contact into its correct place. It is easy to follow and takes `O(n²)` time in the worst case.

## Run

```sh
node app.js
```

The example prints all contacts, searches for a name, and prints the alphabetically sorted list. Try changing the search term or adding a contact to the array.
