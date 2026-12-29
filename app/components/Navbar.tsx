
"use client";

import Image from "next/image";
import {
  AlignJustify,
  ShoppingCart,
  LogIn,
  LogOut,
} from "@deemlol/next-icons";
import {
  useContext,
  useEffect,
  useMemo,
  useState,
  type ChangeEvent,
  type KeyboardEvent,
} from "react";
import Link from "next/link";
import { ShopContext } from "../context/ShopContext";
import { useCartStore } from "../hooks/useCartStore";
import { usePathname, useRouter } from "next/navigation";

const Navbar = () => {
  const [menu, setMenu] = useState("");
  const [searchValue, setSearchValue] = useState("");
  const [activeResult, setActiveResult] = useState(-1);

  const {
    openCart,
    openSidebar,
    isLoggedIn,
    handleLogin,
    handleLogout,
    allProducts,
  } = useContext(ShopContext)!;

  const router = useRouter();
  const pathname = usePathname();
  const { counter } = useCartStore();

  const filteredProducts = useMemo(() => {
    const searchTerm = searchValue.trim().toLowerCase();

    if (!searchTerm) return [];

    return allProducts
      .filter((item) => {
        const name = item.name?.toLowerCase() ?? "";
        return name.includes(searchTerm);
      })
      .slice(0, 5);
  }, [allProducts, searchValue]);

  const showSearchResults = searchValue.trim().length > 0;

  useEffect(() => {
    if (pathname === "/") setMenu("shop");
    else if (pathname === "/men") setMenu("men");
    else if (pathname === "/women") setMenu("women");
    else setMenu("");
  }, [pathname]);

  useEffect(() => {
    setActiveResult(-1);
  }, [searchValue]);

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value);
  };

  const getProduct = (slug: string) => {
    router.push(`/product/${slug}`);
    setSearchValue("");
    setActiveResult(-1);
  };

  const handleSearchKeyDown = (
    e: KeyboardEvent<HTMLInputElement>
  ) => {
    if (!showSearchResults || filteredProducts.length === 0) {
      if (e.key === "Escape") {
        setSearchValue("");
      }
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveResult((current) =>
        current >= filteredProducts.length - 1 ? 0 : current + 1
      );
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveResult((current) =>
        current <= 0 ? filteredProducts.length - 1 : current - 1
      );
    }

    if (e.key === "Enter") {
      e.preventDefault();

      const selectedIndex = activeResult >= 0 ? activeResult : 0;
      const selectedProduct = filteredProducts[selectedIndex];

      if (selectedProduct?.slug) {
        getProduct(selectedProduct.slug);
      }
    }

    if (e.key === "Escape") {
      setSearchValue("");
      setActiveResult(-1);
    }
  };

  return (
    <header className="fixed top-0 z-30 w-full bg-white">
      <nav
        aria-label="Main navigation"
        className="relative flex min-h-[3.5rem] w-full items-center justify-around border-b border-black/[0.06] px-3 py-3 shadow-[0_2px_8px_rgba(0,0,0,0.035)] transition-shadow duration-300"
      >
        {/* Mobile menu */}
        <button
          type="button"
          onClick={openSidebar}
          className="small-screen flex min-h-10 min-w-10 items-center justify-center rounded-full transition-colors duration-200 hover:bg-gray-100 active:scale-95"
          aria-label="Open sidebar"
          aria-haspopup="true"
        >
          <AlignJustify size={24} color="#000" />
        </button>

        {/* Logo */}
        <Link
          className="flex shrink-0 cursor-pointer items-center transition-opacity duration-200 hover:opacity-75"
          href="/"
          onClick={() => setMenu("shop")}
          aria-label="Lumine home"
        >
          <Image
            src="/logo.png"
            alt="Lumine"
            width={100}
            height={20}
            priority
          />
        </Link>

        {/* Desktop navigation */}
        <ul className="big-screen flex items-center gap-8 text-lg font-Irish md:gap-10">
          {[
            { name: "Shop", href: "/", key: "shop" },
            { name: "Men", href: "/men", key: "men" },
            { name: "Women", href: "/women", key: "women" },
          ].map((item) => (
            <li
              key={item.key}
              className="group relative flex flex-col items-center"
            >
              <Link
                href={item.href}
                onClick={() => setMenu(item.key)}
                aria-current={menu === item.key ? "page" : undefined}
                className={`relative py-1 transition-colors duration-200 ${
                  menu === item.key
                    ? "text-black"
                    : "text-gray-500 hover:text-black"
                }`}
              >
                {item.name}
              </Link>

              {menu === item.key && (
                <hr className="mt-0.5 w-full border-0 border-b-2 border-black transition-all duration-300" />
              )}
            </li>
          ))}
        </ul>

        {/* Search and actions */}
        <div className="flex items-center gap-3 md:gap-6">
          {/* Product search */}
          <div className="relative hidden h-10 w-full min-w-[180px] rounded-full border border-[#3374a1] px-3 transition-all duration-200 focus-within:border-[#225477] focus-within:ring-2 focus-within:ring-[#3374a1]/10 md:block md:w-[220px]">
            <input
              type="search"
              placeholder="Search product"
              value={searchValue}
              onChange={onChange}
              onKeyDown={handleSearchKeyDown}
              className="h-full w-full rounded-full border-0 bg-transparent px-1 text-sm outline-none placeholder:text-gray-400"
              aria-label="Search products"
              aria-expanded={showSearchResults}
              aria-controls="navbar-search-results"
              aria-autocomplete="list"
              aria-activedescendant={
                activeResult >= 0
                  ? `navbar-search-option-${activeResult}`
                  : undefined
              }
              autoComplete="off"
            />

            {showSearchResults && (
              <div
                id="navbar-search-results"
                role="listbox"
                aria-label="Product search results"
                className="absolute left-0 top-[calc(100%+10px)] z-50 max-h-80 w-full overflow-y-auto rounded-xl border border-gray-100 bg-white py-2 shadow-[0_8px_30px_rgba(0,0,0,0.10)] animate-in fade-in slide-in-from-top-1 duration-200"
              >
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((item, index) => (
                    <button
                      type="button"
                      role="option"
                      aria-selected={activeResult === index}
                      id={`navbar-search-option-${index}`}
                      key={item._id}
                      onClick={() => {
                        if (item.slug) getProduct(item.slug);
                      }}
                      className={`block w-full px-4 py-3 text-left text-sm transition-colors duration-150 ${
                        activeResult === index
                          ? "bg-gray-100"
                          : "hover:bg-gray-50"
                      }`}
                    >
                      {item.name}
                    </button>
                  ))
                ) : (
                  <p className="px-4 py-4 text-center text-sm text-gray-500">
                    No products found.
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Authentication */}
          {isLoggedIn ? (
            <button
              type="button"
              onClick={handleLogout}
              className="big-screen flex h-10 w-10 items-center justify-center rounded-full transition-all duration-200 hover:bg-gray-100 hover:scale-105 active:scale-95"
              aria-label="Logout"
              title="Logout"
            >
              <LogOut
                color="#000"
                className="h-6 w-6 md:h-[26px] md:w-[26px]"
              />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleLogin}
              className="big-screen flex h-10 w-10 items-center justify-center rounded-full transition-all duration-200 hover:bg-gray-100 hover:scale-105 active:scale-95"
              aria-label="Login"
              title="Login"
            >
              <LogIn
                color="#000"
                className="h-6 w-6 md:h-[26px] md:w-[26px]"
              />
            </button>
          )}

          {/* Cart */}
          <button
            type="button"
            onClick={openCart}
            className="relative flex h-10 w-10 items-center justify-center rounded-full transition-all duration-200 hover:bg-gray-100 hover:scale-105 active:scale-95"
            aria-label={`Open cart, ${counter} items`}
            title="Open cart"
          >
            <ShoppingCart
              color="#000"
              className="h-6 w-6 md:h-[27px] md:w-[27px]"
            />

            <span
              role="region"
              aria-label="Cart counter"
              className="absolute -right-1 -top-1 flex h-[19px] min-w-[19px] items-center justify-center rounded-full bg-black px-1 text-[10px] font-semibold leading-none text-white ring-2 ring-white transition-transform duration-200"
            >
              {counter}
            </span>
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
