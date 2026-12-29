
"use client";

import Link from "next/link";
import Image from "next/image";
import { useContext, useState } from "react";
import { ChevronRight, ChevronLeft } from "@deemlol/next-icons";
import { products } from "@wix/stores";

import { useWixClient } from "../hooks/useWixClient";
import { useCartStore } from "../hooks/useCartStore";
import { ShopContext } from "../context/ShopContext";

interface Props {
  id: string;
  image: string[];
  price: number;
  name: string;
  slug: string;
  product: products.Product;
}

const Item = ({ image, price, name, slug, product }: Props) => {
  const [index, setIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [selectedSize, setSelectedSize] = useState("");

  const { openCart } = useContext(ShopContext)!;
  const wixClient = useWixClient();
  const { addItem } = useCartStore();

  // Remove empty image URLs.
  const validImages = image.filter(Boolean);
  const currentImage = validImages[index] ?? validImages[0];

  // Only display actual size options.
  const sizeOption = product.productOptions?.find(
    (option) => option.name?.toLowerCase() === "size"
  );

  const sizes =
    sizeOption?.choices?.map((choice) => choice.value).filter(Boolean) ?? [];

  const handleNextImage = () => {
    if (validImages.length < 2) return;

    setIndex((prev) => (prev + 1) % validImages.length);
  };

  const handlePrevImage = () => {
    if (validImages.length < 2) return;

    setIndex((prev) => (prev - 1 + validImages.length) % validImages.length);
  };

  const handleSizeChange = (sizeName: string) => {
    const variant = product.variants?.find(
      (variant) => variant.choices?.["Size"] === sizeName
    );

    if (!variant?._id || !product._id) {
      return;
    }

    setSelectedSize(sizeName);
    addItem(wixClient, product._id, variant._id);
    openCart();
  };

  return (
    <article className="h-full w-full basis-full overflow-hidden font-Itim">
      <div
        className="group relative w-full"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Product image */}
        <div className="relative aspect-square w-full overflow-hidden bg-gray-100">
          {currentImage ? (
            <Link
              href={`/product/${slug}`}
              aria-label={`View ${name}`}
              className="block h-full w-full"
            >
              <Image
                src={currentImage}
                alt={name}
                width={500}
                height={500}
                sizes="(max-width: 768px) 50vw, 33vw"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </Link>
          ) : (
            <div className="flex h-full w-full items-center justify-center text-sm text-gray-400">
              Image unavailable
            </div>
          )}

          {/* Image navigation */}
          {validImages.length > 1 && (
            <div className="absolute inset-0 hidden items-center justify-between px-2 lg:flex">
              <button
                type="button"
                onClick={handlePrevImage}
                aria-label="Previous product image"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/80 opacity-0 shadow-sm transition-all duration-300 hover:bg-white group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-black"
              >
                <ChevronLeft size={20} color="#000" />
              </button>

              <button
                type="button"
                onClick={handleNextImage}
                aria-label="Next product image"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/80 opacity-0 shadow-sm transition-all duration-300 hover:bg-white group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-black"
              >
                <ChevronRight size={20} color="#000" />
              </button>
            </div>
          )}

          {/* Desktop size selection */}
          {sizes.length > 0 && (
            <div
              className={`absolute left-0 top-0 hidden h-9 w-full items-center gap-1 bg-[#d6d2d2] px-2 transition-transform duration-300 lg:flex ${
                isHovered ? "translate-y-0" : "-translate-y-full"
              }`}
            >
              {sizes.map((size) => (
                <button
                  type="button"
                  key={size}
                  onClick={() => handleSizeChange(size!)}
                  aria-label={`Add ${name} in size ${size} to cart`}
                  aria-pressed={selectedSize === size}
                  className={`min-w-0 flex-1 border border-black px-1 text-center text-sm transition-colors duration-200 hover:bg-white ${
                    selectedSize === size
                      ? "bg-black text-white hover:bg-black"
                      : "bg-transparent text-black"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Product information */}
      <div className="mt-1">
        <Link
          href={`/product/${slug}`}
          className="line-clamp-2 text-[.9rem] transition-colors duration-200 hover:text-[#9c7474] md:text-base"
        >
          {name}
        </Link>

        <p aria-label="Product price" className="text-[.9rem] md:text-base">
          ${price}
        </p>
      </div>
    </article>
  );
};

export default Item;
