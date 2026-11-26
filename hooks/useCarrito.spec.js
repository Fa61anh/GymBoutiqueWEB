const QUnit = require("qunit");

const agregarAlCarrito = (carrito, producto) => {
  const existe = carrito.find((item) => item.id === producto.id);
  if (existe) {
    return carrito.map((item) =>
      item.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item
    );
  }
  return [...carrito, { ...producto, cantidad: 1 }];
};

const eliminarDelCarrito = (carrito, productoId) => {
  return carrito.filter((item) => item.id !== productoId);
};

const calcularTotal = (carrito) => {
  return carrito.reduce((total, item) => total + item.price * item.cantidad, 0);
};

const vaciarCarrito = () => [];

const validarStock = (producto, cantidadDeseada) => {
  return cantidadDeseada <= (producto.stock || 10);
};

const seleccionarMembresia = (planes, idPlan) => {
  return planes.find(p => p.id === idPlan) || null;
};


QUnit.module("Pruebas Unitarias para el Carrito y Tienda (useCarrito)", () => {

  QUnit.test("Debe agregar un producto nuevo al carrito con cantidad 1", (assert) => {
    const carritoInicial = [];
    const producto = { id: "1", name: "Proteína Whey", price: 32990 };

    const resultado = agregarAlCarrito(carritoInicial, producto);

    assert.equal(resultado.length, 1, "El carrito debe contener 1 elemento");
    assert.equal(resultado[0].cantidad, 1, "La cantidad inicial del producto debe ser 1");
    assert.equal(resultado[0].name, "Proteína Whey", "El nombre del producto debe coincidir");
  });

  QUnit.test("Debe incrementar la cantidad si el producto ya existe en el carrito", (assert) => {
    const carritoInicial = [{ id: "1", name: "Proteína Whey", price: 32990, cantidad: 1 }];
    const producto = { id: "1", name: "Proteína Whey", price: 32990 };

    const resultado = agregarAlCarrito(carritoInicial, producto);

    assert.equal(resultado.length, 1, "El número de productos únicos no debe aumentar");
    assert.equal(resultado[0].cantidad, 2, "La cantidad del producto debe haber aumentado a 2");
  });

  QUnit.test("Debe eliminar un producto correctamente del carrito", (assert) => {
    const carritoInicial = [
      { id: "1", name: "Proteína Whey", price: 32990, cantidad: 1 },
      { id: "2", name: "Botella Térmica", price: 27990, cantidad: 1 }
    ];

    const resultado = eliminarDelCarrito(carritoInicial, "1");

    assert.equal(resultado.length, 1, "Debe quedar 1 solo producto en el carrito");
    assert.equal(resultado[0].id, "2", "El producto restante debe ser la Botella Térmica");
  });

  QUnit.test("Debe calcular correctamente el total a pagar", (assert) => {
    const carrito = [
      { id: "1", name: "Proteína Whey", price: 32990, cantidad: 2 }, 
      { id: "2", name: "Botella Térmica", price: 27990, cantidad: 1 }  
    ];

    const total = calcularTotal(carrito);

    assert.equal(total, 93970, "El total acumulado debe ser $93.970");
  });

  QUnit.test("Debe vaciar completamente el carrito", (assert) => {
    const resultado = vaciarCarrito();
    assert.equal(resultado.length, 0, "El carrito debe quedar con 0 elementos");
  });

  QUnit.test("Debe validar que la cantidad solicitada no supere el stock disponible", (assert) => {
    const producto = { id: "3", name: "Cinturón", stock: 5 };
    const esValido = validarStock(producto, 3);
    assert.true(esValido, "Debe permitir la compra si hay stock suficiente");
  });

  QUnit.test("Debe rechazar la compra si excede el stock disponible", (assert) => {
    const producto = { id: "3", name: "Cinturón", stock: 2 };
    const esValido = validarStock(producto, 5);
    assert.false(esValido, "No debe permitir la compra si supera el stock");
  });

  QUnit.test("Debe encontrar y seleccionar correctamente un plan de membresía existente", (assert) => {
    const planes = [
      { id: "basico", name: "Plan Básico", price: 19990 },
      { id: "premium", name: "Plan VIP", price: 29990 }
    ];

    const planSeleccionado = seleccionarMembresia(planes, "premium");

    assert.ok(planSeleccionado, "El plan debe encontrarse");
    assert.equal(planSeleccionado.name, "Plan VIP", "El nombre del plan debe coincidir");
  });

  QUnit.test("Debe retornar null si se intenta seleccionar un plan de membresía inexistente", (assert) => {
    const planes = [{ id: "basico", name: "Plan Básico", price: 19990 }];
    const planSeleccionado = seleccionarMembresia(planes, "inexistente");

    assert.equal(planSeleccionado, null, "Debe retornar null para un plan que no existe");
  });

  QUnit.test("Debe retornar un total de 0 si el carrito está vacío", (assert) => {
    const carritoVacio = [];
    const total = calcularTotal(carritoVacio);

    assert.equal(total, 0, "El total para un carrito vacío debe ser 0");
  });

});