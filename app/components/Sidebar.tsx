
"use client";

import { useContext, useEffect, useRef } from "react";
import { ShopContext } from "../context/ShopContext";
import { X, LogIn, LogOut } from "@deemlol/next-icons";
import Image from "next/image";
import Link from "next/link";

import Sidebar_search from "./sidebar/sidebar_search";
import Sidebar_links from "./sidebar/sidebar_links";

const Sidebar = () => {
  const {
    isSidebarOpen,
    closeSidebar,
    isLoggedIn,
    handleLogin,
    handleLogout,
  } = useContext(ShopContext)!;

  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isSidebarOpen) return;

    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeSidebar();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);

      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus();
      }
    };
  }, [isSidebarOpen, closeSidebar]);

  return (
    <div
      role="dialog"
      aria-label="Mobile navigation"
      aria-modal={isSidebarOpen}
      aria-hidden={!isSidebarOpen}
      className={`fixed inset-0 z-50 ${
        isSidebarOpen
          ? "pointer-events-auto"
          : "pointer-events-none"
      }`}
    >
      {/* Backdrop */}
      <div
        onClick={closeSidebar}
        aria-hidden="true"
        className={`absolute inset-0 bg-black/45 transition-opacity duration-300 ease-in-out ${
          isSidebarOpen ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Sidebar panel */}
      <aside
        className={`relative flex h-full w-[80%] max-w-sm flex-col overflow-y-auto bg-white px-4 shadow-xl transition-transform duration-300 ease-in-out ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex w-full items-center justify-between border-b border-gray-100 py-4">
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeSidebar}
            aria-label="Close sidebar"
            className="flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-200 hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            <X size={24} color="#000" />
          </button>

          <Link
            href="/"
            onClick={closeSidebar}
            aria-label="Lumine homepage"
            className="flex items-center"
          >
            <Image
              src="/logo.png"
              alt="Lumine"
              width={100}
              height={20}
              priority
            />
          </Link>

          {isLoggedIn ? (
            <button
              type="button"
              onClick={handleLogout}
              aria-label="Log out"
              className="flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-200 hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              <LogOut size={24} color="#000" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleLogin}
              aria-label="Log in"
              className="flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-200 hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              <LogIn size={24} color="#000" />
            </button>
          )}
        </div>

        {/* Search */}
        <div className="py-5">
          <Sidebar_search />
        </div>

        {/* Navigation links */}
        <div className="flex-1">
          <Sidebar_links />
        </div>
      </aside>
    </div>
  );
};

export default Sidebar;
