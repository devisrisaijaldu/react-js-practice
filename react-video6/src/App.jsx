//onsubmit event handling in react js 
import React, { useState } from 'react';
import "./App.css";

const App = () => {
  const [name, setName] = useState("");

  function handleSubmit() {
    console.log("Submitted:", name);
  }

  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
      >
        <input
          type="text"
          placeholder="Enter name...."
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default App;
