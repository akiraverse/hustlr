import express from "express";
import { getAllPositionedApplied, getPositionedAppliedById, createPositionedApplied, updatePositionApplied, deletePositionApplied } from "../controllers/positionAppliedController";
import { verifyToken, verifyRole } from "../middleware/authorization";
import { Role } from "@prisma/client";

const app = express()
app.use(express.json())

app.get('/', [verifyToken, verifyRole([Role.society, Role.company])], getAllPositionedApplied)
app.get('/:id', [verifyToken, verifyRole([Role.society, Role.company])], getPositionedAppliedById)
app.post('/', [verifyToken, verifyRole([Role.society])], createPositionedApplied)
app.put('/:id', [verifyToken, verifyRole([Role.company])], updatePositionApplied)
app.delete('/:id', [verifyToken, verifyRole([Role.society, Role.company])], deletePositionApplied)

export default app;