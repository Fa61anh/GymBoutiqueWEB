"use client";

import { useEffect, useState, FormEvent } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

export default function AdminPanelPage() {
  const { usuario, cargando } = useAuth();
  const router = useRouter();
  const [productos, setProductos] = useState<any[]>([]);
  const [boletas, setBoletas] = useState<any[]>([]);
  const [categorias, setCategorias] = useState<any[]>([]);

  const [stocksEditados, setStocksEditados] = useState<{ [key: string]: number }>({});
  const [preciosEditados, setPreciosEditados] = useState<{ [key: string]: number }>({});
  const [mensajeActualizacion, setMensajeActualizacion] = useState("");

  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [description, setDescription] = useState("");
  const [categoriaId, setCategoriaId] = useState("1");

  const cargarDatos = async (token: string) => {
    const [resProd, resBol, resCat] = await Promise.all([
      fetch("http://localhost:8080/api/v1/productos", { cache: "no-store" }),
      fetch("http://localhost:8080/api/v1/boletas", {
        headers: { Authorization: `Bearer ${token}` },
      }),
      fetch("http://localhost:8080/api/v1/categorias"),
    ]);

    if (resProd.ok) {
      const listaProd = await resProd.json();
      setProductos(listaProd);

      const mapaStocks: { [key: string]: number } = {};
      const mapaPrecios: { [key: string]: number } = {};
      listaProd.forEach((p: any) => {
        mapaStocks[p.id] = p.stock;
        mapaPrecios[p.id] = p.price;
      });
      setStocksEditados(mapaStocks);
      setPreciosEditados(mapaPrecios);
    }
    if (resBol.ok) setBoletas(await resBol.json());
    if (resCat.ok) setCategorias(await resCat.json());
  };

  useEffect(() => {
    if (cargando) return;
    if (!usuario || (usuario.rol !== "ADMIN" && usuario.rol !== "VENDEDOR")) {
      router.push("/login");
      return;
    }
    cargarDatos(usuario.token);
  }, [usuario, cargando, router]);

  const handleCrearProducto = async (e: FormEvent) => {
    e.preventDefault();
    if (!usuario) return;

    const res = await fetch("http://localhost:8080/api/v1/productos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${usuario.token}`,
      },
      body: JSON.stringify({
        id,
        name,
        price: Number(price),
        stock: Number(stock),
        description,
        image: "/img/proteina.jpg",
        brand: "IRONSTRONG",
        categoriaId: Number(categoriaId),
      }),
    });

    if (res.ok) {
      setId("");
      setName("");
      setPrice("");
      setStock("");
      setDescription("");
      setMensajeActualizacion("Producto creado con éxito.");
      setTimeout(() => setMensajeActualizacion(""), 3000);
      cargarDatos(usuario.token);
    } else {
      alert("Error al crear producto");
    }
  };

  const handleActualizarProducto = async (producto: any) => {
    if (!usuario) return;

    const nuevoStock = Number(stocksEditados[producto.id]);
    const nuevoPrecio = Number(preciosEditados[producto.id]);

    if (nuevoStock < 0 || nuevoPrecio < 0) {
      alert("El stock y el precio no pueden ser negativos.");
      return;
    }

    const res = await fetch(`http://localhost:8080/api/v1/productos/${producto.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${usuario.token}`,
      },
      body: JSON.stringify({
        id: producto.id,
        name: producto.name,
        price: nuevoPrecio,
        stock: nuevoStock,
        description: producto.description,
        image: producto.image,
        brand: producto.brand,
        categoriaId: producto.categoria?.id || 1,
      }),
    });

    if (res.ok) {
      setMensajeActualizacion(`"${producto.name}" actualizado (Stock: ${nuevoStock}).`);
      setTimeout(() => setMensajeActualizacion(""), 3000);
      cargarDatos(usuario.token);
    } else {
      alert("Error al actualizar el producto en el servidor.");
    }
  };

  const handleEliminarProducto = async (prodId: string) => {
    if (!usuario || !confirm("¿Eliminar este producto?")) return;
    const res = await fetch(`http://localhost:8080/api/v1/productos/${prodId}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${usuario.token}` },
    });
    if (res.ok) {
      setMensajeActualizacion("Producto eliminado.");
      setTimeout(() => setMensajeActualizacion(""), 3000);
      cargarDatos(usuario.token);
    }
  };

  if (cargando || !usuario) return null;

  return (
    <main className="container mx-auto px-4 py-12 max-w-6xl space-y-12">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white">
            Panel de Gestión ({usuario.rol})
          </h1>
          <p className="text-zinc-400 text-sm">
            {usuario.rol === "ADMIN"
              ? "Control total de inventario, stock, catálogo y ventas."
              : "Consulta de boletas e inventario disponible."}
          </p>
        </div>

        {mensajeActualizacion && (
          <div className="bg-emerald-900/50 border border-emerald-500 text-emerald-200 px-4 py-2 rounded-xl text-sm font-medium">
            {mensajeActualizacion}
          </div>
        )}
      </div>

      {usuario.rol === "ADMIN" && (
        <section className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
          <h2 className="text-xl font-bold text-white mb-4">Agregar Nuevo Producto / Plan</h2>
          <form onSubmit={handleCrearProducto} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <input
              type="text"
              placeholder="ID único (ej: creatina)"
              value={id}
              onChange={(e) => setId(e.target.value)}
              required
              className="px-3 py-2 rounded-lg bg-zinc-800 border border-zinc-700 text-white text-sm"
            />
            <input
              type="text"
              placeholder="Nombre del producto"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="px-3 py-2 rounded-lg bg-zinc-800 border border-zinc-700 text-white text-sm"
            />
            <select
              value={categoriaId}
              onChange={(e) => setCategoriaId(e.target.value)}
              className="px-3 py-2 rounded-lg bg-zinc-800 border border-zinc-700 text-white text-sm"
            >
              {categorias.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nombre}
                </option>
              ))}
            </select>
            <input
              type="number"
              placeholder="Precio (CLP)"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
              className="px-3 py-2 rounded-lg bg-zinc-800 border border-zinc-700 text-white text-sm"
            />
            <input
              type="number"
              placeholder="Stock inicial"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              required
              className="px-3 py-2 rounded-lg bg-zinc-800 border border-zinc-700 text-white text-sm"
            />
            <input
              type="text"
              placeholder="Descripción breve"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              className="px-3 py-2 rounded-lg bg-zinc-800 border border-zinc-700 text-white text-sm"
            />
            <button
              type="submit"
              className="sm:col-span-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-lg text-sm cursor-pointer"
            >
              Guardar en PostgreSQL
            </button>
          </form>
        </section>
      )}

      <section className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 overflow-x-auto">
        <h2 className="text-xl font-bold text-white mb-4">Catálogo e Inventario</h2>
        <table className="w-full text-left text-sm text-zinc-300">
          <thead className="border-b border-zinc-800 text-zinc-400">
            <tr>
              <th className="py-2">ID</th>
              <th className="py-2">Nombre</th>
              <th className="py-2">Categoría</th>
              <th className="py-2">Precio (CLP)</th>
              <th className="py-2">Stock</th>
              {usuario.rol === "ADMIN" && <th className="py-2">Acciones</th>}
            </tr>
          </thead>
          <tbody>
            {productos.map((p) => (
              <tr key={p.id} className="border-b border-zinc-800/60">
                <td className="py-2.5 font-mono text-xs">{p.id}</td>
                <td className="py-2.5 font-medium text-white">{p.name}</td>
                <td className="py-2.5">{p.categoria?.nombre}</td>
                <td className="py-2.5">
                  {usuario.rol === "ADMIN" ? (
                    <input
                      type="number"
                      min={0}
                      value={preciosEditados[p.id] ?? p.price}
                      onChange={(e) =>
                        setPreciosEditados({
                          ...preciosEditados,
                          [p.id]: Number(e.target.value),
                        })
                      }
                      className="w-28 px-2 py-1 rounded bg-zinc-800 border border-zinc-700 text-white text-sm"
                    />
                  ) : (
                    `$${Number(p.price).toLocaleString("es-CL")}`
                  )}
                </td>
                <td className="py-2.5">
                  {usuario.rol === "ADMIN" ? (
                    <input
                      type="number"
                      min={0}
                      value={stocksEditados[p.id] ?? p.stock}
                      onChange={(e) =>
                        setStocksEditados({
                          ...stocksEditados,
                          [p.id]: Number(e.target.value),
                        })
                      }
                      className="w-20 px-2 py-1 rounded bg-zinc-800 border border-zinc-700 text-white text-sm"
                    />
                  ) : (
                    p.stock
                  )}
                </td>
                {usuario.rol === "ADMIN" && (
                  <td className="py-2.5 flex items-center gap-3">
                    <button
                      onClick={() => handleActualizarProducto(p)}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium px-3 py-1 rounded cursor-pointer"
                    >
                      Guardar
                    </button>
                    <button
                      onClick={() => handleEliminarProducto(p.id)}
                      className="text-red-400 hover:text-red-300 text-xs underline cursor-pointer"
                    >
                      Eliminar
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 overflow-x-auto">
        <h2 className="text-xl font-bold text-white mb-4">Registro de Ventas (Boletas)</h2>
        {boletas.length === 0 ? (
          <p className="text-zinc-400 text-sm">Aún no se han emitido boletas.</p>
        ) : (
          <table className="w-full text-left text-sm text-zinc-300">
            <thead className="border-b border-zinc-800 text-zinc-400">
              <tr>
                <th className="py-2">N° Boleta</th>
                <th className="py-2">Cliente</th>
                <th className="py-2">Fecha</th>
                <th className="py-2">Total</th>
                <th className="py-2">Estado</th>
              </tr>
            </thead>
            <tbody>
              {boletas.map((b) => (
                <tr key={b.id} className="border-b border-zinc-800/60">
                  <td className="py-2.5 font-bold text-blue-400">#{b.id}</td>
                  <td className="py-2.5">{b.usuario?.correo}</td>
                  <td className="py-2.5">{new Date(b.fecha).toLocaleString("es-CL")}</td>
                  <td className="py-2.5 font-bold text-white">
                    ${Number(b.total).toLocaleString("es-CL")}
                  </td>
                  <td className="py-2.5 text-emerald-400">{b.estado}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </main>
  );
}