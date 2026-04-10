import express from "express";
import cors from "cors";

import imovelRoutes from "./imovel/imovel.routes";
import comodoRoutes from "./comodo/comodo.routes";

export const app = express();

app.use(cors());
app.use(express.json());

app.use(imovelRoutes);
app.use(comodoRoutes);