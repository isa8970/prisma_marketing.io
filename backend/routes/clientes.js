import { Router } from "express";
import pool from "../bd.js";

const router = Router();

// Ruta para crear

router.post("/", async (req, res) => {
    try {
        const { id_contacto_c,p_nombre, p_apellido, mail, contacto_e, edad, servicio} = req.body;
        const newcamp = await pool.query(
            "INSERT INTO clientes (id_contacto_c, p_nombre, p_apellido, mail, contacto_e, edad, servicio) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *",
            [id_contacto_c, p_nombre, p_apellido, mail, contacto_e, edad, servicio]
        )
         res.json(newcamp.rows[0]); 
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al crear el cliente" });
    }
});

//Ruta para obtener todos los datos

router.get("/", async (req, res) => {
    try {
        const todosclientes = await pool.query("SELECT * FROM clientes");
        res.json(todosclientes.rows);
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Error al obtener los clientes" });
        }
});

// Actualizar 

router.put("/:id", async (req, res) => {
    try {
        const {id_contacto_c, p_nombre, p_apellido, mail, contacto_e, edad, servicio } = req.body;
        const id = req.params.id;
        const updatedcliente = await pool.query(
            "UPDATE clientes SET id_contacto_c = $1, p_nombre = $2, p_apellido = $3, mail = $4, contacto_e = $5, edad = $6, servicio = $7 WHERE id_cliente = $8 RETURNING *",
            [id_contacto_c, p_nombre, p_apellido, mail, contacto_e, edad, servicio, id]
        );
        res.json(updatedcliente.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al actualizar el cliente" });
    }
});

// Eliminar

router.delete("/:id", async (req,res) => {
    try {
        const { id } = req.params;
        await pool.query("DELETE FROM clientes WHERE id_cliente = $1", [id]);
        res.json({ message: "Cliente eliminado"});
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al eliminar el cliente"});
    }
});



export default router;