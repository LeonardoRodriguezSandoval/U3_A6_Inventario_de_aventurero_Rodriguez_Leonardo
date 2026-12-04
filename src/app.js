import express from 'express';
import cors from 'cors';

import InventarioRouter from "./service/InventarioService.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hola mundo desde mi servidor con express');
});

app.use("/inventario", InventarioRouter);

export default app;
