import { Router } from "express";
import pool from "../bd.js";

const router = Router();

// Ruta para crear

router.post("/", async (req, res) => {
    try {
        const { id_empleado, fecha_registro, mail, tel, contacto_e, nom_con_e } = req.body;
        const newcamp = await pool.query(
            "INSERT INTO contacto_empleados (id_empleado, fecha_registro, mail, tel, contacto_e, nom_con_e) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *",
            [id_empleado, fecha_registro, mail, tel, contacto_e, nom_con_e]
        );
        res.json(newcamp.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al crear el contacto del empleado" });
    }
});

//Ruta para obtener todos los datos

router.get("/", async (req, res) => {
    try {
        const todoscontactosE = await pool.query("SELECT * FROM contacto_empleados");
        res.json(todoscontactosE.rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al obtener los contactos de los empleados" });
    }
});

//actualizar

router.put("/:id", async (req, res) => {
    try {
        const {id_empleado, fecha_registro, mail, tel, contacto_e, nom_con_e} = req.body;
        const id = req.params.id;
        const updatedcontactoE = await pool.query(
            "UPDATE contacto_empleados SET id_empleado = $1, fecha_registro = $2, mail = $3, tel = $4, contacto_e = $5, nom_con_e = $6 WHERE id_contacto_e = $7 RETURNING *",
            [id_empleado, fecha_registro, mail, tel, contacto_e, nom_con_e, id]
        );
        res.json(updatedcontactoE.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al actualizar el contacto del empleado"});
    }
});

//eliminar

router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const deletedcontactoE = await pool.query("DELETE FROM contacto_empleados WHERE id_contacto_e= $1 RETURNING *", [id]);
        res.json({ message: "Contacto del empleado eliminado" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al eliminar el contacto del empleado" });
    }
});

export default router;