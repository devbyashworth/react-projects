import { useEffect, useState } from "react";
import { Link, Outlet } from "react-router-dom";

const pages = {
  about: {
    title: "About",
    content:
      "I am a frontend developer with a passion for creating beautiful, responsive user interfaces. With experience in React, Vue, and Angular, I specialize in building scalable and maintainable web applications. I enjoy collaborating with designers and backend developers to bring ideas to life and deliver exceptional user experiences.",
  },

  portfolio: {
    title: "Portfolio",
    content:
      "Check out some of my recent projects and case studies. From e-commerce platforms to interactive dashboards, I have worked on a variety of applications that showcase my skills in frontend development and UI/UX design. Each project highlights my ability to create intuitive interfaces and seamless user experiences.",
  },

  services: {
    title: "Services",
    content:
      "I help teams and creators build beautiful, responsive frontends: component design and development, design systems, improvements, performance optimization, and UI architecture. Whether you need a single component or a full design system, I can help you ship your product faster and with better quality.",
  },

  contact: {
    title: "Contact",
    content:
      "Have a project in mind? Let's talk! You can reach me at [email@example.com](mailto:email@example.com). I look forward to hearing from you and exploring how we can work together to create something amazing.",
  },
};

const links = Object.entries(pages);

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen((open) => !open);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-is-open", isMenuOpen);

    return () => {
      document.body.classList.remove("menu-is-open");
    };
  }, [isMenuOpen]);

  const menuClass = isMenuOpen ? "open" : "";

  return (
    <>
      <button
        type="button"
        className={`menu-toggle ${menuClass}`}
        onClick={toggleMenu}
        aria-label={
          isMenuOpen ? "Close navigation menu" : "Open navigation menu"
        }
        aria-expanded={isMenuOpen}
        aria-controls="main-navigation"
      >
        {" "}
        <span className="menu-icon" aria-hidden="true">
          {" "}
          <span /> <span />{" "}
        </span>{" "}
      </button>

      <div className={`background ${menuClass}`} aria-hidden="true" />

      <div
        id="main-navigation"
        className={`menu ${menuClass}`}
        aria-hidden={!isMenuOpen}
      >
        <nav aria-label="Main navigation">
          {links.map(([slug, page], index) => (
            <Link
              key={slug}
              to={`/${slug}`}
              onClick={closeMenu}
              tabIndex={isMenuOpen ? 0 : -1}
              style={{
                "--delay": `${(index + 1) * 80}ms`,
              }}
            >
              {page.title}
            </Link>
          ))}
        </nav>
      </div>

      <main className={`content ${menuClass}`}>
        <Outlet />
      </main>
    </>
  );
}

export default App;
