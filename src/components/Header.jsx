const Header = ({ count }) => {
  return (
    <header className="w-full">
      <h1 className="text-white text-center text-2xl sm:text-3xl font-semibold">
        My To-Do App
      </h1>
      {count > 0 && (
        <p className="text-center text-white/40 text-sm mt-1">
          {count} task{count !== 1 ? "s" : ""} remaining
        </p>
      )}
    </header>
  );
};

export default Header;
