
import { useState } from "react";

function PasswordInput() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="form-group">
      <label htmlFor="password">Password</label>

      <div className="password-wrapper">
        <input
          type={showPassword ? "text" : "password"}
          id="password"
          name="password"
          placeholder="Create a password"
          minLength="8"
          required
        />

        <button
          type="button"
          className="password-toggle"
          onClick={() => setShowPassword(!showPassword)}
          aria-label={showPassword ? "Hide password" : "Show password"}
        >
          {showPassword ? "Hide" : "Show"}
        </button>
      </div>

      <small className="password-hint">
        Use 8 or more characters, including a number.
      </small>
    </div>
  );
}

export default PasswordInput;
