const Input = ({ value, onChange, onKeyDown }) => {
  return (
    <div className="flex-1">
      <input
        type="text"
        name="text"
        placeholder="Type something..."
        value={value}
        onChange={onChange}
        onKeyDown={onKeyDown}
        className="bg-transparent border-none outline-none w-full px-3 py-2.5 text-base rounded-full shadow-[inset_2px_5px_10px_rgb(5,5,5)] text-white"
      />
    </div>
  );
};

export default Input;
