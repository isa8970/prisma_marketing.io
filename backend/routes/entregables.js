import { Router } from "express";
import pool from "../bd.js";

const router = Router();

// Ruta para crear

router.post("/", async (req, res) => {
    try {
        const {id_campana, id_empleado, fecha_lim, estado, prioridad, descripcion} = req.body;
        const newcamp = await pool.query(
            "INSERT INTO entregables (id_campana, id_empleado, fecha_lim, estado, prioridad, descripcion) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *",
            [id_campana, id_empleado, fecha_lim, estado, prioridad, descripcion]
        );
        res.json(newcamp.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al crear el entregable" });
    }
});

//Ruta para obtener todos los datos

router.get("/", async (req, res) => {
    try {
        const todosentregables = await pool.query("SELECT * FROM entregables");
        res.json(todosentregables.rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al obtener los entregables" });
    }
});

//actualizar

router.put("/:id", async (req, res) => {
    try {
        const {id_campana, id_empleado, fecha_lim, estado, prioridad, descripcion } = req.body;
        const id = req.params.id;
        const updatedentregable = await pool.query(
            "UPDATE entregables SET id_campana = $1, id_empleado = $2, fecha_lim = $3, estado = $4, prioridad = $5, descripcion = $6 WHERE id_entregable = $7 RETURNING *",
            [id_campana, id_empleado, fecha_lim, estado, prioridad, descripcion, id]
        );
        res.json(updatedentregable.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al actualizar el entregable"});
    }
});

//eliminar

router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const deletedentregable = await pool.query("DELETE FROM entregables WHERE id_entregable = $1 RETURNING *", [id]);
        res.json({ message: "Entregable eliminado" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al eliminar el entregable" });
    }
});


export default router;