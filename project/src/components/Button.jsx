const Button = ({ children, className = "", onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-lg bg-black text-white hover:bg-white hover:border hover:border-black hover:text-black transition ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;