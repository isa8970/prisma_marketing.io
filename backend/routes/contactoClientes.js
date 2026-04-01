import { Router } from "express";
import pool from "../bd.js";

const router = Router();

// Ruta para crear

router.post("/", async (req, res) => {
    try {
        const { fecha_registro, mail, tel, contacto_e, nom_con_e} = req.body;
        const newcamp = await pool.query(
            "INSERT INTO contacto_clientes (fecha_registro, mail, tel, contacto_e, nom_con_e) VALUES ($1, $2, $3, $4, $5) RETURNING *",
            [fecha_registro, mail, tel, contacto_e, nom_con_e]
        );
        res.json(newcamp.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al crear el contacto del cliente" });
    }
});

//Ruta para obtener todos los datos

router.get("/", async (req, res) => {
    try {
        const todoscontactosC = await pool.query("SELECT * FROM contacto_clientes");
        res.json(todoscontactosC.rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al obtener los contactos de los clientes" });
    }
});

//Actualizar

router.put("/:id", async (req, res) => {
    try {
        const { fecha_registro, mail, tel, contacto_e, nom_con_e } = req.body;
        const id = req.params.id;
        const updatedContactoC = await pool.query(
            "UPDATE contacto_clientes SET fecha_registro = $1, mail = $2, tel = $3, contacto_e = $4, nom_con_e = $5 WHERE id_contactoc = $6 RETURNING *",
            [fecha_registro, mail, tel, contacto_e, nom_con_e, id]
        );
        res.json(updatedContactoC.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al actualizar el contacto del cliente" });
    }
});

// eliminar :ob

router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const deletedContactoC = await pool.query("DELETE FROM contacto_clientes WHERE id_contactoc = $1 RETURNING *", [id]);
        res.json({ message: "Contacto del cliente eliminado" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al eliminar el contacto del cliente" });
    }
});

export default router;