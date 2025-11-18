import express from "express";
import { getAllAvailablePosition, getAvailablePositionById, createAvailablePosition, updateAvailablePosition, deleteAvailablePosition } from "../controllers/availablePositionController";
import { verifyAddAvailablePosition, verifyEditAvailablePosition } from "../middleware/positionAppliedValidation";
import { verifyToken, verifyRole } from "../middleware/authorization";
import optionalVerifyToken from "../middleware/optionalVerifyToken";
import { Role } from "@prisma/client";

const app = express()
app.use(express.json())

// CANNOT BE FILTERED YET
// NO TOKEN -> ALL 
// TOKEN AND SOCIETY USER -> ALL
// TOKEN AND COMPANY USER -> FILTERED ACCORDING TO THE LOGGED IN ID 

app.get('/', [verifyToken, verifyRole([Role.company, Role.society])], getAllAvailablePosition)
app.get('/:id', [verifyToken, verifyRole([Role.company, Role.society])], getAvailablePositionById)
app.post('/', [verifyToken, verifyRole([Role.company])], createAvailablePosition, verifyAddAvailablePosition)
app.put('/:id', [verifyToken, verifyRole([Role.company])], updateAvailablePosition, verifyEditAvailablePosition)
app.delete('/:id', [verifyToken, verifyRole([Role.company])], deleteAvailablePosition)

export default app;