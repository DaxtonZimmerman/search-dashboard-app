# Day 6 — Search Dashboard App

This app searches a list of tools I use for websites, music, and videos. The list and result count change as I type, and the browser tab shows what I'm searching for.

## Run the app

```bash
npm install
npm run dev
```

Open the localhost address printed in the terminal. `npm run build` creates the production build.

## Features

- A controlled search input using `useState` and `onChange`.
- A live display of what's typed in the input.
- Search by name or category, ignoring capital letters and extra spaces at the ends.
- A result count and a message when nothing matches.
- One `useEffect` that updates the page title, like `Searching: React`.

## Reflection

1. **What is the difference between an event and an effect?** An event happens because someone does something, like typing or clicking. An effect runs after React updates the screen to keep something outside React in sync, like the browser tab title.

2. **When should you use `useEffect`?** When I need to connect the component to something outside React. In this app, I use it to change `document.title` when the search changes.

3. **When should you avoid it?** If I can calculate something from the state I already have, I don't need an effect. The filtered list can be calculated while the component renders. A button click can also be handled right in its event handler.

4. **What does the dependency array do?** It tells React which values the effect uses. Mine has `[query]`, so the effect runs when the component first mounts and whenever the query changes. An empty array runs on mount, and leaving the array out runs after every render. Strict Mode also checks effects with an extra setup and cleanup in development.

5. **Why is cleanup important?** Cleanup stops things the effect started, like a timer, an event listener, or an old fetch request. Otherwise, those things could keep running after the component is gone or the value changes. This title effect doesn't need cleanup because it doesn't start an ongoing process.

The title effect is in `src/App.jsx`. The filter is calculated above it during rendering. The list of tools is in `src/items.js`.
