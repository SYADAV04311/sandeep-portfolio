import { Download, Menu, X } from "lucide-react";

type SiteHeaderProps = {
  menuOpen: boolean;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
};

const SiteHeader = ({
  menuOpen,
  onToggleMenu,
  onCloseMenu,
}: SiteHeaderProps) => (
  <header className="topbar">
    <a className="brand" href="#home" onClick={onCloseMenu}>
      <span className="brand-mark">SK</span>
      <span>
        SANDEEP<span className="brand-dot">.</span>
      </span>
    </a>
    <button
      className="mobile-menu"
      aria-label="Toggle navigation"
      aria-expanded={menuOpen}
      onClick={onToggleMenu}
    >
      {menuOpen ? <X /> : <Menu />}
    </button>
    <nav className={menuOpen ? "nav open" : "nav"} aria-label="Main navigation">
      {["About", "Experience", "Skills", "Projects", "Contact"].map((item) => (
        <a key={item} href={`#${item.toLowerCase()}`} onClick={onCloseMenu}>
          {item}
        </a>
      ))}
      <a
        className="nav-cta"
        href="/Sandeep-Kumar-Resume.pdf"
        target="_blank"
        rel="noreferrer"
      >
        Resume <Download size={14} />
      </a>
    </nav>
  </header>
);

export default SiteHeader;
