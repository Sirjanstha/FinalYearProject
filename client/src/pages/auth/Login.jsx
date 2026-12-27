import { useState } from 'react';
import AuthLayout from '../../layouts/AuthLayout';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import PasswordInput from '../../components/auth/PasswordInput';
import './Login.css';

function Login() {
  // Store the user's email and password
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  // Update the form whenever the user types
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // We will connect this to our login API in the next step
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login form data:', formData);
  };

  return (
    <AuthLayout>
      <nav className="login-nav">
        <span>New to SkillBridge?</span>
        <a href="/register">Create an account</a>
      </nav>

      <div className="login-container">
        <div className="login-heading">
          <span className="login-eyebrow">WELCOME BACK</span>

          <h1>Good to have you back.</h1>

          <p className="login-subtitle">Sign in to continue building your career journey.</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <Input
            label="Email address"
            name="email"
            type="email"
            placeholder="you@example.com"
            value={formData.email}
            onChange={handleChange}
          />

          <PasswordInput value={formData.password} onChange={handleChange} />

          <div className="login-options">
            <label className="remember-me">
              <input type="checkbox" />
              <span>Remember me</span>
            </label>

            <a href="/forgot-password">Forgot password?</a>
          </div>

          <Button type="submit">Sign in to your account</Button>
        </form>

        <p className="login-footer">Your next chapter starts where you left off.</p>
      </div>

      <div className="privacy-note">
        <span>♙</span>
        Your profile and career information stay private.
      </div>
    </AuthLayout>
  );
}

export default Login;
