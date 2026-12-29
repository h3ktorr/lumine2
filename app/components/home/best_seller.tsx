
import { wixClientServer } from "@/app/lib/wixClientServer";
import Item from "../item";
import { products } from "@wix/stores";
import { Suspense } from "react";

const Best_sellers = async () => {
  const categoryId = process.env.BEST_SELLERS_CATEGORY_ID!;

  const wixClient = await wixClientServer();

  const res = await wixClient.products
    .queryProducts()
    .eq("collectionIds", categoryId)
    .limit(6)
    .find();

  return (
    <section className="mt-14 flex w-full flex-col overflow-hidden">
      <h2 className="font-Irish text-xl md:text-2xl">
        Best Sellers
      </h2>

      {res.items.length > 0 ? (
        <div className="mt-4 grid w-full grid-cols-2 gap-4 md:grid-cols-3">
          {res.items.map((product: products.Product) => {
            const images =
              product.media?.items
                ?.map((item) => item.image?.url ?? "")
                .filter(Boolean) ?? [];

            return (
              <Suspense
                key={product._id}
                fallback={
                  <div className="aspect-[3/4] w-full animate-pulse rounded-md bg-gray-100" />
                }
              >
                <Item
                  product={product}
                  id={product._id!}
                  name={product.name || ""}
                  image={images}
                  price={product.priceData?.price || 0}
                  slug={product.slug!}
                />
              </Suspense>
            );
          })}
        </div>
      ) : (
        <p className="mt-6 text-center font-Itim text-base text-gray-500">
          No best sellers available at the moment.
        </p>
      )}
    </section>
  );
};

export default Best_sellers;
