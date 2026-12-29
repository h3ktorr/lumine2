
"use client";

import { ShopContext } from "@/app/context/ShopContext";
import { Minus, Plus } from "@deemlol/next-icons";
import Link from "next/link";
import { useContext } from "react";
import { usePathname } from "next/navigation";

const Sidebar_links = () => {
  const {
    sidebarLinks,
    closeSidebar,
    handleCategory,
  } = useContext(ShopContext)!;

  const pathname = usePathname();

  const isActive = (address: string) => {
    return (
      pathname === address ||
      (address !== "/" && pathname.startsWith(`${address}/`))
    );
  };

  const allCategoriesActive = pathname === "/";

  return (
    <nav
      aria-label="Mobile shop navigation"
      className="mt-4 mr-4 mb-0 ml-0 font-Itim text-base"
    >
      {/* All categories */}
      <Link
        href="/"
        onClick={closeSidebar}
        aria-current={allCategoriesActive ? "page" : undefined}
        className={`mb-4 flex items-center rounded-lg px-3 py-2 text-xl transition-colors duration-200 ${
          allCategoriesActive
            ? "bg-gray-100 text-black"
            : "text-gray-700 hover:bg-gray-50 hover:text-black"
        }`}
      >
        All Categories
      </Link>

      {/* Main categories */}
      <div className="flex flex-col">
        {sidebarLinks.map((item) => {
          const categoryActive = isActive(item.address);
          const expanded = item.categoryState;
          const sublinksId = `sidebar-sublinks-${item.id}`;

          return (
            <div
              key={item.id}
              className="border-b border-gray-100 py-2"
            >
              <div className="flex items-center justify-between gap-3">
                <Link
                  href={item.address}
                  onClick={closeSidebar}
                  aria-current={categoryActive ? "page" : undefined}
                  className={`flex-1 rounded-lg px-3 py-2 text-xl transition-colors duration-200 ${
                    categoryActive
                      ? "font-semibold text-black"
                      : "text-gray-700 hover:text-black"
                  }`}
                >
                  {item.name}
                </Link>

                <button
                  type="button"
                  onClick={() => handleCategory(item.id)}
                  aria-label={`${expanded ? "Collapse" : "Expand"} ${item.name} subcategories`}
                  aria-expanded={expanded}
                  aria-controls={sublinksId}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors duration-200 hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                >
                  {expanded ? (
                    <Minus size={17} color="#000" />
                  ) : (
                    <Plus size={17} color="#000" />
                  )}
                </button>
              </div>

              {/* Subcategories */}
              <div
                id={sublinksId}
                hidden={!expanded}
                role="region"
                aria-label={`${item.name} subcategories`}
                className="ml-4 mt-1 border-l border-gray-200 pl-3"
              >
                <div className="flex flex-col gap-1 py-1">
                  {item.links.map((data) => {
                    const sublinkActive = isActive(data.link_address);

                    return (
                      <Link
                        key={data.link_address}
                        href={data.link_address}
                        onClick={closeSidebar}
                        aria-current={sublinkActive ? "page" : undefined}
                        className={`rounded-md px-3 py-2 text-base transition-colors duration-200 ${
                          sublinkActive
                            ? "font-semibold text-black"
                            : "text-gray-600 hover:bg-gray-50 hover:text-black"
                        }`}
                      >
                        {data.link_name}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </nav>
  );
};

export default Sidebar_links;
