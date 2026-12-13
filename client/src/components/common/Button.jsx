
function Button({ children, type = "button", onClick }) {
    return (
      <button
        type={type}
        className="submit-button"
        onClick={onClick}
      >
        {children}
      </button>
    );
  }
  
  export default Button;
  