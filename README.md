# Orbit Dropdown

A small React dropdown component that takes an `items` array, opens on hover or
keyboard focus, toggles by click, and closes when an item is selected. It
includes accessible menu semantics and a responsive demo.

## Run

```sh
npm install
npm run dev
```

Requires Node.js 18+. Build static files with `npm run build` and deploy
`dist/`.

## Component usage

```jsx
<Dropdown
  label="My account"
  items={[{ id: "profile", label: "View profile" }]}
  onSelect={(item) => console.log(item)}
/>
```

Files: `src/Dropdown.jsx` is the reusable component, `src/main.jsx` is its
example, and `src/styles.css` contains the design.
