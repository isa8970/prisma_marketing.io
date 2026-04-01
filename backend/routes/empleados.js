import { Router } from "express";
import pool from "../bd.js";

const router = Router();

// Ruta para crear

router.post("/", async (req, res) => {
    try {
        const {p_nombre, p_apellido, residencia, sexo, edad, curp, rfc, id_contacto_e, id_salario } = req.body;
        const newcamp = await pool.query(
            "INSERT INTO empleados (p_nombre, p_apellido, residencia, sexo, edad, curp, rfc, id_contacto_e, id_salario) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *",
            [p_nombre, p_apellido, residencia, sexo, edad, curp, rfc, id_contacto_e, id_salario]
        );
        res.json(newcamp.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al crear empleado" });
    }
});

//Ruta para obtener todos los datos

router.get("/", async (req, res) => {
    try {
        const todosempleados = await pool.query("SELECT * FROM empleados");
        res.json(todosempleados.rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al obtener los empleados" });
    }
});

//actualizar

router.put("/:id", async (req, res) => {
    try {
        const { p_nombre, p_apellido, residencia, sexo, edad, curp, rfc, id_contacto_e, id_salario} = req.body;
        const id = req.params.id;
        const updatedEmpleado = await pool.query(
            "UPDATE empleados SET p_nombre = $1, p_apellido = $2, residencia = $3, sexo = $4, edad = $5, curp = $6, rfc = $7, id_contacto_e = $8, id_salario = $9 WHERE id_empleado = $10 RETURNING *",
            [p_nombre, p_apellido, residencia, sexo, edad, curp, rfc, id_contacto_e, id_salario, id]
        );
        res.json(updatedEmpleado.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al actualizar el empleado"});
    }
});

//eliminar

router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const deletedEmpleado = await pool.query("DELETE FROM empleados WHERE id_empleado = $1 RETURNING *", [id]);
        res.json({ message: "Empleado eliminado" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al eliminar el empleado" });
    }
});


export default router;