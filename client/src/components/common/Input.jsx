
function Input({ label, type = "text", placeholder, name, required = true }) {
    return (
      <div className="form-group">
        <label htmlFor={name}>{label}</label>
  
        <input
          type={type}
          id={name}
          name={name}
          placeholder={placeholder}
          required={required}
        />
      </div>
    );
  }
  
  export default Input;
  