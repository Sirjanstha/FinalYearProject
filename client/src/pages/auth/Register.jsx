
import { useState } from "react";

import AuthLayout from "../../layouts/AuthLayout";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import PasswordInput from "../../components/auth/PasswordInput";
import { registerUser } from "../../services/authService";

import "./Register.css";

function Register() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");
    setLoading(true);

    try {
      const response = await registerUser(formData);

      setMessage(response.message);

      setFormData({
        fullName: "",
        email: "",
        password: "",
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <nav className="register-nav">
        <span>Already have an account?</span>
        <a href="/login">Sign in</a>
      </nav>

      <div className="register-container">
        <h1>Start building your bridge.</h1>

        <p className="register-subtitle">
          A little clarity can take you a long way.
        </p>

        <form onSubmit={handleSubmit}>
          <Input
            label="Full name"
            name="fullName"
            placeholder="Enter your full name"
            value={formData.fullName}
            onChange={handleChange}
          />

          <Input
            label="Email address"
            name="email"
            type="email"
            placeholder="you@example.com"
            value={formData.email}
            onChange={handleChange}
          />

          <PasswordInput
            value={formData.password}
            onChange={handleChange}
          />

          <div className="terms">
            <input type="checkbox" id="terms" required />

            <label htmlFor="terms">
              I agree to the Terms of Service and Privacy Policy.
            </label>
          </div>

          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}

          {message && (
            <p className="form-success" role="status">
              {message}
            </p>
          )}

          <Button type="submit" disabled={loading}>
            {loading ? "Creating account..." : "Create my account"}
          </Button>
        </form>

        <p className="next-text">
          Next: add your skills and choose a target role.
        </p>
      </div>

      <div className="privacy-note">
        <span>♙</span>
        Your profile and CV are private to your account.
      </div>
    </AuthLayout>
  );
}

export default Register;
