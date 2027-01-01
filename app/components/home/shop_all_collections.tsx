
"use client";

import { ShopContext } from "@/app/context/ShopContext";
import { X } from "@deemlol/next-icons";
import Link from "next/link";
import { useContext, useEffect, useRef } from "react";

const Shop_all_collections = () => {
  const {
    sidebarLinks,
    isAllCollectionsOpen,
    closeAllCollections,
  } = useContext(ShopContext)!;

  const collectionRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Close when clicking the backdrop.
  const handleCollectionClose = (
    e: React.MouseEvent<HTMLDivElement>
  ) => {
    if (e.target === collectionRef.current) {
      closeAllCollections();
    }
  };

  // Escape key and background scroll management.
  useEffect(() => {
    if (!isAllCollectionsOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeAllCollections();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isAllCollectionsOpen, closeAllCollections]);

  return (
    <div
      ref={collectionRef}
      onClick={handleCollectionClose}
      role="dialog"
      aria-modal="true"
      aria-label="Shop all collections"
      aria-hidden={!isAllCollectionsOpen}
      className={`fixed inset-0 z-50 flex h-screen w-screen items-center justify-center bg-black/50 p-4 transition-all duration-500 ease-in-out ${
        isAllCollectionsOpen
          ? "visible translate-y-0 opacity-100"
          : "invisible -translate-y-full opacity-0 pointer-events-none"
      }`}
    >
      <div className="flex h-[80%] max-h-[700px] w-[90%] flex-col items-center justify-center gap-8 overflow-hidden rounded-xl bg-white font-Itim sm:w-[75%] lg:w-[60%]">

        {/* Header */}
        <div className="flex w-full items-center justify-between gap-4 px-6 pt-6 md:justify-center md:gap-16 md:px-8 md:pt-0">
          <h2 className="text-xl sm:text-2xl">
            Shop All Collections
          </h2>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeAllCollections}
            aria-label="Close collections"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-200 hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            <X size={22} color="#000" />
          </button>
        </div>

        {/* Collection links */}
        <div className="scroll-hidden flex w-full flex-col gap-10 overflow-y-auto overscroll-contain px-8 pb-6 md:flex-row md:justify-center md:gap-24">
          {sidebarLinks.map((item) => {
            const { name, id, links, address } = item;

            return (
              <div className="shrink-0 text-base sm:text-xl" key={id}>
                <h3 className="underline underline-offset-4">
                  <Link
                    href={address}
                    onClick={closeAllCollections}
                    className="transition-colors duration-200 hover:text-[#A96161]"
                  >
                    {name}'s Clothes
                  </Link>
                </h3>

                <div className="mt-4 space-y-2 text-[.9rem] sm:text-[1.1rem]">
                  {links.map((sub) => (
                    <p key={sub.link_address}>
                      <Link
                        href={sub.link_address}
                        onClick={closeAllCollections}
                        className="transition-colors duration-200 hover:text-[#A96161]"
                      >
                        {name}'s {sub.link_name}
                      </Link>
                    </p>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Shop_all_collections;
