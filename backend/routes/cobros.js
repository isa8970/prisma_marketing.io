import { Router } from "express";
import pool from "../bd.js";

const router = Router();

// Ruta para crear

router.post("/", async (req, res) => {
    try {
        const { id_folio, nombre_cliente, fecha_c, cantidad} = req.body;
        const newcamp = await pool.query(
            "INSERT INTO cobro (id_folio, nombre_cliente, fecha_c, cantidad) VALUES ($1, $2, $3, $4) RETURNING *",
            [id_folio, nombre_cliente, fecha_c, cantidad]
        )
        res.json(newcamp.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al crear el cobro" });
    }
});

//Ruta para obtener todos los datos

router.get('/', async (req, res) => {
    try {
        const todosCobros = await pool.query("SELECT * FROM cobro");
        res.json(todosCobros.rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al obtener los cobros" });
    }
});

// Actualizar

router.put("/:id", async (req, res) => {
    try {
        const { id_folio, nombre_cliente, fecha_c, cantidad } = req.body;
        const id = req.params.id;
        const updatedCobro = await pool.query(
            "UPDATE cobro SET id_folio = $1, nombre_cliente = $2, fecha_c = $3, cantidad = $4 WHERE id_cobro = $5 RETURNING *",
            [id_folio, nombre_cliente, fecha_c, cantidad, id]
        );
        res.json(updatedCobro.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al actualizar el cobro" });
    }
});

// eliminar :o(

router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        await pool.query("DELETE FROM cobro WHERE id_cobro = $1", [id]);
        res.json({ message: "Cobro eliminado" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al eliminar el cobro" });
    }
});

export default router;