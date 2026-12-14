import React, { useEffect, useRef, useState } from "react";
import {
  BrowserRouter,
  Route,
  Link,
  Routes,
  useSearchParams,
} from "react-router-dom";
import {
  RiArrowDownSLine,
  RiHome4Line,
  RiPagesLine,
  RiPencilRulerLine,
  RiFolderImageLine,
  RiGamepadLine,
} from "@remixicon/react";
import styles from "./NavBar.module.css";
import { ThemeToggle } from "./ThemeToggle";
import { defaultToolId, toolList } from "../pages/sandbox/toolList";

const enum Page {
  home = "home",
  resume = "resume",
  projects = "projects",
  sandbox = "sandbox",
}

type PageInfo = {
  name: string;
  route: string;
  icon: React.ReactElement;
};

const Info: Record<Page, PageInfo> = {
  home: {
    name: "Home",
    route: "home",
    icon: <RiHome4Line />,
  },
  resume: {
    name: "Resume",
    route: "resume",
    icon: <RiPagesLine />,
  },
  projects: {
    name: "Design",
    route: "projects",
    icon: <RiFolderImageLine />,
  },
  sandbox: {
    name: "Sandbox",
    route: "sandbox",
    icon: <RiGamepadLine />,
  },
};

const pages = [Page.home, Page.resume, Page.projects, Page.sandbox];

// The Sandbox entry opens a menu of its tools instead of going straight to it.
const SandboxMenu = ({ active }: { active: boolean }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [open, setOpen] = useState(false);
  const itemRef = useRef<HTMLLIElement>(null);
  const activeTool = active
    ? (searchParams.get("tool") ?? defaultToolId)
    : null;

  // Close on a click outside the menu or on Escape.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!itemRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const info = Info[Page.sandbox];

  return (
    <li
      ref={itemRef}
      className={styles.menuItem}
      // Hover opens it for a mouse; touch and keyboard use the button.
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
    >
      <button
        className={`${styles.navButton} ${active ? styles.active : ""}`}
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls="sandbox-menu"
        onClick={() => setOpen((o) => !o)}
      >
        {info.icon}
        {info.name}
        <RiArrowDownSLine
          size={16}
          className={`${styles.chevron} ${open ? styles.chevronOpen : ""}`}
        />
      </button>
      {open && (
        <ul id="sandbox-menu" className={styles.menu}>
          {toolList.map(
            (tool) =>
              !tool?.hidden && (
                <li key={tool.id}>
                  <button
                    className={styles.menuButton}
                    aria-current={tool.id === activeTool ? "page" : undefined}
                    onClick={() => {
                      setSearchParams({ page: info.route, tool: tool.id });
                      setOpen(false);
                    }}
                  >
                    {tool.label}
                  </button>
                </li>
              ),
          )}
        </ul>
      )}
    </li>
  );
};

const NavBar = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = searchParams.get("page");

  return (
    <>
      <nav>
        <ul className={styles.links}>
          {pages.map((page) =>
            page === Page.sandbox ? (
              <SandboxMenu
                key={Info[page].name}
                active={currentPage === Info[page].route}
              />
            ) : (
              <li key={Info[page].name}>
                <button
                  className={styles.navButton}
                  onClick={() => setSearchParams({ page: Info[page].route })}
                  disabled={currentPage === Info[page].route}
                >
                  {Info[page].icon}
                  {Info[page].name}
                </button>
              </li>
            ),
          )}
          <li className={styles.toggleItem}>
            <ThemeToggle />
          </li>
        </ul>
      </nav>
    </>
  );
};

export default NavBar;
