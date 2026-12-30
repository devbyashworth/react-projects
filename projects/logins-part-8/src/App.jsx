import { useState } from "react";

const CardBackground = ({ activeView }) => (
  <div
    className={`card-bg ${activeView === "login" ? "login" : ""}`}
    aria-hidden="true"
  />
);

const SocialButtons = () => (
  <div className="sso" aria-label="Social sign-in options">
    <a
      href="#"
      className="fa-brands fa-github"
      aria-label="Continue with GitHub"
    />
    <a
      href="#"
      className="fa-brands fa-facebook"
      aria-label="Continue with Facebook"
    />
    <a
      href="#"
      className="fa-brands fa-linkedin"
      aria-label="Continue with LinkedIn"
    />
    <a
      href="#"
      className="fa-brands fa-instagram"
      aria-label="Continue with Instagram"
    />
  </div>
);

const HeroPanel = ({ type, activeView, title, text, buttonText, onToggle }) => (
  <section
    className={`hero ${type} ${activeView === type ? "active" : ""}`}
    aria-hidden={activeView !== type}
  >
    <h2>{title}</h2>
    <p>{text}</p>

    <button type="button" onClick={onToggle}>
      {buttonText}
    </button>
  </section>
);

const RegisterForm = ({ activeView }) => (
  <section
    className={`form register ${activeView === "register" ? "active" : ""}`}
    aria-hidden={activeView !== "register"}
  >
    <h2>Sign Up</h2>

    <SocialButtons />

    <p>Or use your email address.</p>

    <form onSubmit={(event) => event.preventDefault()}>
      <label htmlFor="register-name" className="sr-only">
        Full Name
      </label>
      <input
        type="text"
        id="register-name"
        name="name"
        placeholder="Full Name"
        autoComplete="name"
        required
      />

      <label htmlFor="register-email" className="sr-only">
        Email Address
      </label>
      <input
        type="email"
        id="register-email"
        name="email"
        placeholder="Email Address"
        autoComplete="email"
        required
      />

      <label htmlFor="register-password" className="sr-only">
        Password
      </label>
      <input
        type="password"
        id="register-password"
        name="password"
        placeholder="Password"
        autoComplete="new-password"
        required
      />

      <button type="submit">SIGN UP</button>
    </form>
  </section>
);

const LoginForm = ({ activeView }) => (
  <section
    className={`form login ${activeView === "login" ? "active" : ""}`}
    aria-hidden={activeView !== "login"}
  >
    <h2>Login</h2>

    <SocialButtons />

    <p>Or use your email address.</p>

    <form onSubmit={(event) => event.preventDefault()}>
      <label htmlFor="login-email" className="sr-only">
        Email Address
      </label>
      <input
        type="email"
        id="login-email"
        name="email"
        placeholder="Email Address"
        autoComplete="email"
        required
      />

      <label htmlFor="login-password" className="sr-only">
        Password
      </label>
      <input
        type="password"
        id="login-password"
        name="password"
        placeholder="Password"
        autoComplete="current-password"
        required
      />

      <a href="#forgot-password" className="forgot-password">
        Forgot Password?
      </a>

      <button type="submit">LOGIN</button>
    </form>
  </section>
);

const App = () => {
  const [activeView, setActiveView] = useState("login");

  const toggleView = () => {
    setActiveView((currentView) =>
      currentView === "login" ? "register" : "login",
    );
  };

  return (
    <main className="page">
      <div className="card">
        <CardBackground activeView={activeView} />

        <HeroPanel
          type="register"
          activeView={activeView}
          title="Welcome back"
          text="Login to continue your journey."
          buttonText="LOGIN"
          onToggle={toggleView}
        />

        <RegisterForm activeView={activeView} />

        <HeroPanel
          type="login"
          activeView={activeView}
          title="Hello there"
          text="Begin your journey with us today."
          buttonText="SIGN UP"
          onToggle={toggleView}
        />

        <LoginForm activeView={activeView} />
      </div>
    </main>
  );
};

export default App;
