import './Button.css';

function Button({ children, type = 'button', onClick, disabled = false }) {
  return (
    <button type={type} className="submit-button" onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}

export default Button;
