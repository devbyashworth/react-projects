import { useState } from "react";
import logo from "./assets/dev_by_ashworth.png";
import avatar from "./assets/dev_avatar.png";

const items = [
  { name: "Biography", items: ["About", "Early Life", "Education"] },
  { name: "Projects", items: ["Chatbot", "Movie Website", "Anime Website"] },
  { name: "Tech Stack", items: ["React", "Python", "C++", "Rust"] },
];

export default function Nav() {
  const [translateX, setTranslateX] = useState(0);
  const [activeItem, setActiveItem] = useState(null);
  const [submenuItem, setSubmenuItem] = useState(null);

  const isOpen = !!activeItem?.items?.length;

  const handleHover = (item, e) => {
    if (!item?.items?.length) return;
    setActiveItem(item);
    setSubmenuItem(item);
    const rect = e.currentTarget.getBoundingClientRect();
    setTranslateX(rect.left);
  };

  const closeMenu = () => {
    setActiveItem(null);
    setSubmenuItem(null);
  };

  return (
    <div>
      <nav className="nav">
        <img src={logo} alt="Logo" className="logo" />
        <div className="menu" onMouseLeave={closeMenu}>
          <ul>
            {items.map((item) => (
              <li
                key={item.name}
                tabIndex={0}
                onMouseEnter={(e) => handleHover(item, e)}
                onFocus={(e) => handleHover(item, e)}
              >
                <button type="button">{item.name}</button>
              </li>
            ))}
          </ul>
        </div>
        <img src={avatar} alt="Profile" className="avatar" />
      </nav>

      <div
        className={`submenu ${isOpen ? "open" : ""}`}
        style={{ transform: `translateX(${translateX}px)` }}
        onMouseLeave={closeMenu}
        onMouseEnter={() => submenuItem && setActiveItem(submenuItem)}
      >
        {items.map((item) => (
          <div
            key={item.name}
            className={item.name === submenuItem?.name ? "visible" : ""}
          >
            <ul>
              {item.items.map((link) => (
                <li key={link}>
                  <a href="/">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
