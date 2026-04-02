import { useState } from "react";
import Header from "./components/Header";
import Input from "./components/Input";
import Button from "./components/Button";
import TodoItem from "./components/TodoItem";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState("");

  const addTodo = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    setTodos([{ id: Date.now(), text: trimmed, done: false }, ...todos]);
    setInputValue("");
  };

  const toggleTodo = (id) =>
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  const deleteTodo = (id) => setTodos(todos.filter((t) => t.id !== id));

  const handleKeyDown = (e) => {
    if (e.key === "Enter") addTodo();
  };

  return (
    <section className="min-h-dvh flex items-center justify-center bg-[#111111] px-4">
      <div className="w-full max-w-md bg-[#1a1a1a] rounded-2xl p-6 sm:p-8 shadow-lg flex flex-col gap-4">
        <Header count={todos.filter((t) => !t.done).length} />

        {/* Input row */}
        <div className="flex items-center gap-2">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <Button onClick={addTodo} />
        </div>

        {/* Todo list */}
        {todos.length > 0 ? (
          <ul className="flex flex-col gap-2 mt-2">
            {todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
              />
            ))}
          </ul>
        ) : (
          <p className="text-center text-sm text-white/30 mt-4">
            No tasks yet. Add one above!
          </p>
        )}
      </div>
    </section>
  );
}

export default App;
