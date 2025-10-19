import { createSlice } from "@reduxjs/toolkit";

const loadFromLocal = () => {
  const data = localStorage.getItem("todos");
  return data ? JSON.parse(data) : [];
};

const saveToLocal = (data) => {
  localStorage.setItem("todos", JSON.stringify(data));
};

const todoSlice = createSlice({
  name: "todos",
  initialState: loadFromLocal(),
  reducers: {
    addTodo: (state, action) => {
      state.push({ id: Date.now(), text: action.payload, done: false });
      saveToLocal(state);
    },
    toggleTodo: (state, action) => {
      const todo = state.find((t) => t.id === action.payload);
      if (todo) todo.done = !todo.done;
      saveToLocal(state);
    },
    deleteTodo: (state, action) => {
      const newState = state.filter((t) => t.id !== action.payload);
      saveToLocal(newState);
      return newState;
    },
    editTodo: (state, action) => {
      const todo = state.find((t) => t.id === action.payload.id);
      if (todo) todo.text = action.payload.text;
      saveToLocal(state);
    },
  },
});

export const { addTodo, toggleTodo, deleteTodo, editTodo } = todoSlice.actions;
export default todoSlice.reducer;
        