import { Router } from "express";
import pool from "../bd.js";

const router = Router();

// Ruta para crear

router.post("/", async (req, res) => {
    try {
        const { id_empleado, area, puesto, salario } = req.body;
        const newcamp = await pool.query(
            "INSERT INTO salarios (id_empleado, area, puesto, salario) VALUES ($1, $2, $3, $4) RETURNING *",
            [id_empleado, area, puesto, salario]
        );
        res.json(newcamp.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al crear el salario" });
    }
});

//Ruta para obtener todos los datos

router.get("/", async (req, res) => {
    try {
        const todossalarios = await pool.query("SELECT * FROM salarios");
        res.json(todossalarios.rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al obtener los salarios" });
    }
});

//actualizar

router.put("/:id", async (req, res) => {
    try {
        const {id_empleado, area, puesto, salario } = req.body;
        const id = req.params.id;
        const updated = await pool.query(
            "UPDATE salarios SET id_empleado = $1, area = $2, puesto = $3, salario = $4 WHERE id_salario = $5 RETURNING *",
            [id_empleado, area, puesto, salario, id]
        );
        res.json(updated.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al actualizar el salario"});
    }
});

//eliminar

router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const deletedsalarios = await pool.query("DELETE FROM salarios WHERE id_salario = $1 RETURNING *", [id]);
        res.json({ message: "Salario eliminado" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al eliminar el salario" });
    }
});


export default router;