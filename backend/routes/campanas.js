import { Router } from "express";
import pool from "../bd.js";

const router = Router();

// Ruta para crear una nueva campaña
router.post("/", async (req, res) => {
    try {
        const {id_cliente, fecha_inicio, fecha_fin, presupuesto, costo, solicitudes} = req.body;
        const newcamp = await pool.query(
    "INSERT INTO campanas (id_cliente, fecha_inicio, fecha_fin, presupuesto, costo, solicitudes) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *",
    [id_cliente, fecha_inicio, fecha_fin, presupuesto, costo, solicitudes]);
     res.json(newcamp.rows[0]); 
    } catch (error) {
        console.error(error.message);
        res.status(500).send({ error: "Error al crear la campaña" });
    }
});


// Ruta para obtener todas las campañas
router.get("/", async (req, res) => {
    try {
        const todascampanas = await pool.query("SELECT * FROM campanas");
        res.json(todascampanas.rows);
    } catch (error) {
        console.error(error.message);
        res.status(500).send({ error: "Error al obtener las campañas" });
    }
});

// Actualizar una campaña
router.put("/:id", async (req, res) => {
try {
    const { id } = req.params;
    const { id_cliente, fecha_inicio, fecha_fin, presupuesto, costo, solicitudes } = req.body;
    const updatecamp = await pool.query(
        "UPDATE campanas SET id_cliente = $1, fecha_inicio = $2, fecha_fin = $3, presupuesto = $4, costo = $5, solicitudes = $6 WHERE id_campana = $7 RETURNING *",
        [id_cliente, fecha_inicio, fecha_fin, presupuesto, costo, solicitudes, id]
    );
    res.json({ message: "Campaña actualizada", campana: updatecamp.rows[0] });
} catch (error) {
    console.error(error.message);
    res.status(500).send({ error: "Error al actualizar la campaña" });
}});

// Eliminar una campaña
router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        await pool.query("DELETE FROM campanas WHERE id_campana = $1", [id]);
        res.json({ message: "Campaña eliminada" });
        } catch (error) {
            console.error(error.message);
            res.status(500).send({ error: "Error al eliminar la campaña" });
        }
    });


export default router;