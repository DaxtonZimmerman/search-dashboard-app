import { useEffect, useState } from "react";
import { items } from "./items.js";

function App() {
  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();
  const filteredItems = items.filter((item) =>
    `${item.title} ${item.category}`.toLowerCase().includes(search),
  );

  useEffect(() => {
    document.title = query.trim()
      ? `Searching: ${query.trim()}`
      : "Search Dashboard";
  }, [query]);

  return (
    <main className="page">
      <header className="header">
        <p className="label">My collection</p>
        <h1>Search Dashboard</h1>
        <p>Some of the tools I use for websites, music, and videos.</p>
      </header>

      <section className="search" aria-label="Search collection">
        <label htmlFor="search">Find a tool</label>
        <input
          id="search"
          type="search"
          placeholder="Try React, music, or videos"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          autoComplete="off"
        />
        <p className="query">
          Searching for <strong>{query || "everything"}</strong>
        </p>
      </section>

      <section aria-labelledby="results-heading">
        <div className="heading">
          <h2 id="results-heading">Results</h2>
          <p role="status">
            {filteredItems.length} of {items.length} tools
          </p>
        </div>
        {filteredItems.length > 0 ? (
          <ul className="results">
            {filteredItems.map((item) => (
              <li className="card" key={item.id}>
                <span className="tag">{item.category}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="empty">No tools found. Try a different search.</p>
        )}
      </section>
    </main>
  );
}

export default App;
