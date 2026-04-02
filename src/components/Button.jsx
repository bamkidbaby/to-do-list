const Button = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="bg-white text-black px-5 py-2.5 rounded-full font-medium hover:opacity-80 transition whitespace-nowrap"
    >
      Add
    </button>
  );
};

export default Button;
