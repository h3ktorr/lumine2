
"use client";

import { ShopContext } from "@/app/context/ShopContext";
import { useContext } from "react";

const Collection_button = () => {
  const { openAllCollections } = useContext(ShopContext)!;

  return (
    <div className="mt-12 w-[50%] self-center sm:w-[40%] md:w-[30%]">
      <button
        type="button"
        onClick={openAllCollections}
        className="h-16 w-full cursor-pointer rounded-xl bg-[#A96161] px-3 font-Itim text-lg text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#914f4f] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A96161] active:translate-y-0 active:scale-[0.98] md:h-20 md:text-2xl"
      >
        Shop All Collections
      </button>
    </div>
  );
};

export default Collection_button;
