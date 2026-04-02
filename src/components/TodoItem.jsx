const TodoItem = ({ todo, onToggle, onDelete }) => {
  return (
    <li className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#222] group">
      {/* Checkbox */}
      <button
        onClick={() => onToggle(todo.id)}
        className={`w-5 h-5 rounded-full border-2 flex-shrink-0 transition-colors ${
          todo.done
            ? "bg-white border-white"
            : "border-white/30 hover:border-white/60"
        }`}
      />

      {/* Text */}
      <span
        className={`flex-1 text-sm transition-colors ${
          todo.done ? "line-through text-white/30" : "text-white"
        }`}
      >
        {todo.text}
      </span>

      {/* Delete */}
      <button
        onClick={() => onDelete(todo.id)}
        className="text-white/20 hover:text-white/70 transition-colors text-lg leading-none opacity-0 group-hover:opacity-100"
        aria-label="Delete task"
      >
        ×
      </button>
    </li>
  );
};

export default TodoItem;