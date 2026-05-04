import { useState } from "react";

function Home() {
  const [name, setName] = useState("");

  return (
    <div>
      <h2>Home Page</h2>

      <h3>Form Handling (Live Input)</h3>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <p>Live Output: {name}</p>
    </div>
  );
}

export default Home;