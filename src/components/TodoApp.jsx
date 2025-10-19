import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addTodo, toggleTodo, deleteTodo, editTodo } from "../features/todos/todoSlice";

export default function TodoApp() {
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();
  const [text, setText] = useState("");
  const [editId, setEditId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    if (editId) {
      dispatch(editTodo({ id: editId, text }));
      setEditId(null);
    } else {
      dispatch(addTodo(text));
    }
    setText("");
  };

  return (
    <div style={{ maxWidth: "350px", margin: "50px auto" }}>
      <h2>7-oy imtihon todo list </h2>
      <form onSubmit={handleSubmit} style={{ display: "flex", gap: "8px" }}>
        <input
          type="text"
          value={text}
          placeholder="Soz kiriting..."
          onChange={(e) => setText(e.target.value)}
          style={{ flex: 10, padding: "6px" }}
        />
        <button>{editId ? "Saqlash" : "Qo‘shish"}</button>
      </form>

      <ul style={{ marginTop: "15px", listStyle: "none", padding: 0 }}>
        {todos.map((t) => (
          <li key={t.id} style={{
            display: "flex",
            justifyContent: "space-between",
         
          }}>
            <span onClick={() => dispatch(toggleTodo(t.id))} style={{ cursor: "pointer" }}>
              {t.text}
            </span>
            <div>
                           <button onClick={() => dispatch(deleteTodo(t.id))}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
