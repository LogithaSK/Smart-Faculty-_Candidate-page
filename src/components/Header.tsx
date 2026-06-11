import { Search } from "lucide-react";
import { Logo } from "./ui";

export function Header({ onHome }: { onHome: () => void }) {
  return (
    <header className="topbar">
      <button
        className="brand"
        onClick={onHome}
        type="button"
        aria-label="Go to vacancy page"
      >
        <Logo />
        <span>
          <strong>Chennai Institute of Technology</strong>
          <small>(Autonomous)</small>
        </span>
      </button>
      <label className="search">
        <Search size={16} />
        <input placeholder="Search" />
      </label>
    </header>
  );
}
