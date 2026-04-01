import { Router } from "express";
import pool from "../bd.js";

const router = Router();

// Ruta para crear

router.post("/", async (req, res) => {
    try {
        const {fecha_emision, fecha_entrega, monto, razon_social, rfc, cfdi, giro_fisc, tipo_ente, xml, pdf, observaciones } = req.body;
        const newcamp = await pool.query(
            "INSERT INTO facturas (fecha_emision, fecha_entrega, monto, razon_social, rfc, cfdi, giro_fisc, tipo_ente, xml, pdf, observaciones) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) RETURNING *",
            [fecha_emision, fecha_entrega, monto, razon_social, rfc, cfdi, giro_fisc, tipo_ente, xml, pdf, observaciones]
        );
        res.json(newcamp.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al crear la factura" });
    }
});

//Ruta para obtener todos los datos

router.get("/", async (req, res) => {
    try {
        const todosfacturas = await pool.query("SELECT * FROM facturas");
        res.json(todosfacturas.rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al obtener las facturas" });
    }
});

//actualizar

router.put("/:id", async (req, res) => {
    try {
        const {fecha_emision, fecha_entrega, monto, razon_social, rfc, cfdi, giro_fisc, tipo_ente, xml, pdf, observaciones } = req.body;
        const id = req.params.id;
        const updatedfacturas = await pool.query(
            "UPDATE facturas SET fecha_emision = $1, fecha_entrega = $2, monto = $3, razon_social = $4, rfc = $5, cfdi = $6, giro_fisc = $7, tipo_ente = $8, xml = $9, pdf = $10, observaciones = $11 WHERE id_folio = $12 RETURNING *",
            [fecha_emision, fecha_entrega, monto, razon_social, rfc, cfdi, giro_fisc, tipo_ente, xml, pdf, observaciones, id]
        );
        res.json(updatedfacturas.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al actualizar la factura"});
    }
});

//eliminar

router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const deletedfacturas = await pool.query("DELETE FROM facturas WHERE id_folio = $1", [id]);
        res.json({ message: "Factura eliminada" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al eliminar la factura" });
    }
});


export default router;