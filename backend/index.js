import express from "express";
import cors from "cors";

// todas las rutas :3
import campanasRouter from "./routes/campanas.js";
import clientesRouter from "./routes/clientes.js";
import empleadosRouter from "./routes/empleados.js";
import salariosRouter from "./routes/salarios.js";
import contactoClientesRouter from "./routes/contactoClientes.js";
import contactoEmpleadosRouter from "./routes/contactoEmpleados.js";
import entregablesRouter from "./routes/entregables.js"
import facturasRouter from "./routes/facturas.js";
import cobrosRouter from "./routes/cobros.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/campanas", campanasRouter);
app.use("/clientes", clientesRouter)
app.use("/empleados", empleadosRouter);
app.use("/salarios", salariosRouter);
app.use("/contactoClientes", contactoClientesRouter);
app.use("/contactoEmpleados", contactoEmpleadosRouter);
app.use("/entregables", entregablesRouter);
app.use("/facturas", facturasRouter);
app.use("/cobros", cobrosRouter);

app.listen(5000, () => {
    console.log("Server is listening on port 5000");
});