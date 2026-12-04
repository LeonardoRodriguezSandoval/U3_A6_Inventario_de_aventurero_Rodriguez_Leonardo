import { Router } from "express";

const InventarioRouter = Router();

let inventario = [
    {
        id: 1,
        nombre: "Poción de vida",
        tipo: "CONSUMIBLE",
        cantidad: 5,
        valor: 50
    },
    {
        id: 2,
        nombre: "Espada de hierro",
        tipo: "ARMA",
        cantidad: 1,
        valor: 250
    },
    {
        id: 3,
        nombre: "Escudo de madera",
        tipo: "ARMADURA",
        cantidad: 1,
        valor: 100
    }
];

let siguienteId = 4;

InventarioRouter.get("/", (req, res) => {
    res.status(200).json(inventario);
});

InventarioRouter.post("/", (req, res) => {
    const { nombre, tipo, cantidad, valor } = req.body;

    if (nombre === undefined || nombre.trim() === "") {
        return res.status(400).json({ error: "El nombre es obligatorio" });
    }
    if (tipo !== "ARMA" && tipo !== "ARMADURA" && tipo !== "CONSUMIBLE") {
        return res.status(400).json({ error: "El tipo debe ser ARMA, ARMADURA o CONSUMIBLE" });
    }
    if (cantidad === undefined || cantidad <= 0) {
        return res.status(400).json({ error: "La cantidad debe ser mayor a cero" });
    }
    if (valor === undefined || valor < 0) {
        return res.status(400).json({ error: "El valor no puede ser negativo" });
    }

    const objeto = {
        id: siguienteId,
        nombre: nombre,
        tipo: tipo,
        cantidad: cantidad,
        valor: valor
    };

    siguienteId = siguienteId + 1;
    inventario.push(objeto);

    res.status(201).json(objeto);
});

InventarioRouter.patch("/:id/usar", (req, res) => {
    const id = req.params.id;

    const objeto = inventario.find(objeto => objeto.id === parseInt(id));

    if (!objeto) {
        return res.status(404).json({ error: "Objeto no encontrado" });
    }
    if (objeto.cantidad === 0) {
        return res.status(400).json({ error: "No quedan unidades de este objeto" });
    }

    objeto.cantidad = objeto.cantidad - 1;

    if (objeto.cantidad === 0) {
        inventario = inventario.filter(objeto => objeto.id !== parseInt(id));
        return res.json({ message: "Objeto usado, se acabó y fue eliminado del inventario" });
    }

    res.json({ message: "Objeto usado correctamente", objeto: objeto });
});

export default InventarioRouter;
