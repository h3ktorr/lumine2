
"use client";

import { ShopContext } from "@/app/context/ShopContext";
import { useContext, useMemo, useState } from "react";
import Link from "next/link";

const Sidebar_search = () => {
  const { allProducts, closeSidebar } = useContext(ShopContext)!;
  const [searchValue, setSearchValue] = useState("");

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

  const handleProductSelect = () => {
    setSearchValue("");
    closeSidebar();
  };

  return (
    <div className="relative flex w-full flex-col items-center">
      <div className="flex h-11 w-full items-center rounded-full border border-[#3374a1] px-3 transition-shadow duration-200 focus-within:shadow-[0_0_0_3px_rgba(51,116,161,0.12)]">
        <input
          type="search"
          placeholder="Search products..."
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          role="combobox"
          aria-label="Search products"
          aria-expanded={Boolean(searchValue.trim())}
          aria-controls="sidebar-search-results"
          aria-autocomplete="list"
          className="h-full w-full border-0 bg-transparent px-1 text-base outline-none placeholder:text-gray-400"
        />
      </div>

      {searchValue.trim() && (
        <div
          id="sidebar-search-results"
          role="listbox"
          aria-label="Product search results"
          className="absolute left-0 top-14 z-20 w-full overflow-hidden rounded-xl border border-gray-100 bg-white shadow-xl"
        >
          {filteredProducts.length > 0 ? (
            filteredProducts.map((item) =>
              item.slug ? (
                <Link
                  key={item._id}
                  href={`/product/${item.slug}`}
                  role="option"
                  aria-selected="false"
                  onClick={handleProductSelect}
                  className="flex w-full items-center px-4 py-3 text-left text-sm text-gray-700 transition-colors duration-150 hover:bg-gray-50 hover:text-black focus-visible:bg-gray-50 focus-visible:outline-none"
                >
                  {item.name}
                </Link>
              ) : null
            )
          ) : (
            <p className="px-4 py-4 text-center text-sm text-gray-500">
              No products found.
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default Sidebar_search;
