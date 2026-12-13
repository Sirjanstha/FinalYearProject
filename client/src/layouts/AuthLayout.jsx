
import BrandPanel from "../components/auth/BrandPanel";
import "./AuthLayout.css";

function AuthLayout({ children }) {
  return (
    <div className="auth-layout">
      <BrandPanel />

      <main className="auth-main">
        {children}
      </main>
    </div>
  );
}

export default AuthLayout;
