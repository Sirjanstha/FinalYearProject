
import AuthLayout from "../../layouts/AuthLayout";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import PasswordInput from "../../components/auth/PasswordInput";

import "./Register.css";

function Register() {
  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Registration form submitted!");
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
            name="fullname"
            placeholder="Enter your full name"
          />

          <Input
            label="Email address"
            name="email"
            type="email"
            placeholder="you@example.com"
          />

          <PasswordInput />

          <div className="terms">
            <input
              type="checkbox"
              id="terms"
              required
            />

            <label htmlFor="terms">
              I agree to the Terms of Service and Privacy Policy.
            </label>
          </div>

          <Button type="submit">
            Create my account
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
