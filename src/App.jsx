import React, { useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [selectedFont, setSelectedFont] = useState("Poppins");

 const fonts = [
  "Poppins",
  "Playfair Display",
  "Montserrat",
  "Roboto Mono",
  "Lobster",
  "Oswald",
  "Sacramento",
  "Space Grotesk",
  "Righteous",
  "Bebas Neue",
  "Caveat",
  "Segoe Script"
];


  const copyText = () => {
    navigator.clipboard.writeText(text);
    alert("Copied: " + text);
  };

  return (
    <div className="container">
      <h1>Font Converter 🎨</h1>

      <textarea
        placeholder="Type your text here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      ></textarea>

      <br />

      <label>Select Font Style: </label>
      <select value={selectedFont} onChange={(e) => setSelectedFont(e.target.value)}>
        {fonts.map((font, index) => (
          <option key={index} value={font}>
            {font}
          </option>
        ))}
      </select>

      {/* Neon Preview */}
      <div className="preview neon" style={{ fontFamily: selectedFont }}>
        {text || "Your preview will appear here..."}
      </div>

      <button onClick={copyText}>Copy Text</button>
    </div>
  );
}

export default App;
