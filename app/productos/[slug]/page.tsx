"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import BotonAgregar from "@/components/BotonAgregar";

export default function ProductoConId({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const [slug, setSlug] = useState<string>("");
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    params.then((p) => setSlug(p.slug));
  }, [params]);

  useEffect(() => {
    if (!slug) return;

    fetch(`http://localhost:8080/api/v1/productos/${slug}`, {
      cache: "no-store",
    })
      .then((res) => {
        if (!res.ok) {
          setNotFound(true);
          return null;
        }
        return res.json();
      })
      .then((data) => {
        if (data) setProduct(data);
      })
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <main className="container mx-auto px-4 py-12 text-center text-zinc-400">
        <p>Cargando producto...</p>
      </main>
    );
  }

  if (notFound || !product) {
    return (
      <main className="container mx-auto px-4 py-12 text-center">
        <h1 className="text-2xl font-bold mb-4">Producto no encontrado</h1>
        <Link href="/productos" className="text-blue-600 underline">
          Volver a productos
        </Link>
      </main>
    );
  }

  return (
    <main className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="bg-white dark:bg-zinc-900 rounded-2xl p-6 sm:p-8 shadow-xl border border-zinc-200 dark:border-zinc-800 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="relative w-full h-80 bg-zinc-100 dark:bg-zinc-800 rounded-xl overflow-hidden flex items-center justify-center">
          {product.image && (
            <Image
              src={product.image}
              alt={product.name || "Producto"}
              width={400}
              height={400}
              className="object-contain w-full h-full"
            />
          )}
        </div>

        <div>
          <span className="text-xs font-bold uppercase text-blue-500">
            Stock disponible: {product.stock} unidades
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white mb-2">
            {product.name}
          </h2>

          <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-4">
            ${Number(product.price).toLocaleString("es-CL", { maximumFractionDigits: 0 })}
          </p>

          <p className="text-zinc-600 dark:text-zinc-300 text-sm leading-relaxed mb-6">
            <strong>Descripción completa: </strong>
            {product.description}
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-6">
            <BotonAgregar producto={product} />

            <Link
              href="/productos"
              className="inline-block bg-zinc-700 hover:bg-zinc-600 text-white font-medium px-6 py-2.5 rounded-lg transition-colors shadow text-sm"
            >
              Volver a productos
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}