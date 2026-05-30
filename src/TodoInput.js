import React, { useState } from "react";

function TodoInput({ onAdd }) {
  const [text, setText] = useState("");

  const handleAdd = () => {
    if (text.trim()) {
      onAdd(text);
      setText("");
    }
  };

  return (
    <div>
      <input
        value={text}
        onChange={(e) =>
          setText(e.target.value)
        }
        placeholder="Type a task"
      />

      <button onClick={handleAdd}>
        Add
      </button>
    </div>
  );
}

export default TodoInput;