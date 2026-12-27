import './Input.css';

function Input({ label, type = 'text', placeholder, name, value, onChange, required = true }) {
  return (
    <div className="form-group">
      <label htmlFor={name}>{label}</label>

      <input
        type={type}
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
      />
    </div>
  );
}

export default Input;
