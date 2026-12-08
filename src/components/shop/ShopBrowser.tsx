"use client";

import { useState } from "react";
import { Icon3D } from "@/components/three/Icon3D";
import { shopCategories } from "@/data/shop";
import { formatPrice } from "@/lib/format";

/** Category buttons; the products of the chosen category appear below them. */
export function ShopBrowser() {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const open = shopCategories.find((category) => category.slug === openSlug);

  return (
    <>
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {shopCategories.map((category) => (
          <li key={category.slug}>
            <button
              type="button"
              aria-pressed={category.slug === openSlug}
              aria-controls="shop-products"
              // Clicking the open category again closes it.
              onClick={() => setOpenSlug(category.slug === openSlug ? null : category.slug)}
              className="card-3d h-full w-full cursor-pointer rounded-3xl border-2 border-line bg-surface p-4 text-center aria-pressed:border-brand aria-pressed:bg-sun-soft"
            >
              <Icon3D animated={false} model={category.model} fallback={category.icon} className="size-24" />
              <span className="mt-1 block text-sm font-bold">{category.name}</span>
            </button>
          </li>
        ))}
      </ul>

      <div id="shop-products" aria-live="polite" className="mt-10">
        {open ? (
          <>
            <h2 className="text-2xl font-bold">{open.name}</h2>
            <ul className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {open.products.map((product) => (
                <li key={product.name} className="card-3d flex flex-col rounded-3xl border border-line bg-surface p-4">
                  <span aria-hidden="true" className="flex h-28 items-center justify-center rounded-2xl bg-sun-soft text-5xl">
                    {product.icon}
                  </span>
                  <h3 className="mt-3 font-bold">{product.name}</h3>
                  <p className="text-sm text-muted">{product.detail}</p>
                  <p className="mt-auto pt-2 font-bold text-brand">{formatPrice(product.price)}</p>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="text-center text-muted">Choose a category to see its products.</p>
        )}
      </div>
    </>
  );
}
