import express from "express";
import { getAllRegions, getRegionById } from "../controllers/regionControlller";

const app = express()
app.use(express.json())
app.use(express.urlencoded({ extended: true }));

app.get('/', getAllRegions)
app.get('/:id', getRegionById)

export default app;