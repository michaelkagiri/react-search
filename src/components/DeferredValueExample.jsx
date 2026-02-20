import { useState, useTransition } from "react";

export const DeferredValueExample = () => {
  const [query, setQuery] = useState("");
  const [isPending, startTransition] = useTransition();

  const items = Array.from({ length: 200 }, (_, i) => `Item ${i + 1}`);

  // We keep filter logic simple (you can memoize if needed)
  const filteredItems = items.filter((item) =>
    item.toLowerCase().includes(query.toLowerCase())
  );

  const handleChange = (e) => {
    const value = e.target.value;

    // Mark this update as non-urgent → input stays responsive
    startTransition(() => {
      setQuery(value);
    });
  };

  return (
    <div>
      <input
        type="text"
        value={query}
        onChange={handleChange}
        placeholder="Search items..."
      />

      {isPending ? (
        <div>Loading Search...</div>
      ) : (
        <ul>
          {filteredItems.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  );
};