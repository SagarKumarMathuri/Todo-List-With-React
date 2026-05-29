import { useState } from "react";

const todo = () => {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  return (
    <div className="container">
      <input type="text" value={input} placeholder="New Todo" />

      <button>Submit</button>
    </div>
  );
};

export default todo;
