import { useState } from "react";

export default function Addresses() {
  const [addresses, setAddresses] = useState(
    JSON.parse(localStorage.getItem("addresses")) || []
  );

  const [text, setText] = useState("");

  const addAddress = () => {
    if (!text) return;

    const updated = [...addresses, text];
    setAddresses(updated);

    localStorage.setItem("addresses", JSON.stringify(updated));
    setText("");
  };

  const remove = (i) => {
    const updated = addresses.filter((_, index) => index !== i);
    setAddresses(updated);
    localStorage.setItem("addresses", JSON.stringify(updated));
  };

  return (
    <div className="bg-white text-black p-4 rounded-xl shadow">
      <h2 className="font-bold mb-3">Saved Addresses</h2>

      <div className="flex gap-2 mb-3">
        <input
          className="border p-2 flex-1 rounded"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add new address"
        />
        <button
          onClick={addAddress}
          className="bg-black text-white px-3 rounded"
        >
          Add
        </button>
      </div>

      {addresses.map((a, i) => (
        <div key={i} className="flex justify-between border p-2 mb-2 rounded">
          {a}
          <button onClick={() => remove(i)}>❌</button>
        </div>
      ))}
    </div>
  );
}
