import express from "express"
import { getAllPortofolio, getPortofolioById, createPortofolio, updatePortofolio, deletePortofolio } from "../controllers/portofolioController"
import { verifyToken, verifyRole } from "../middleware/authorization";
import multer from "multer";
import uploadFile from "../middleware/uploadFile";
import { Role } from "@prisma/client";

const app = express()
app.use(express.json())

const upload = multer({ dest: "uploads/" });

app.get('/', [verifyToken, verifyRole([Role.company, Role.society])], getAllPortofolio)
app.get('/:id', [verifyToken, verifyRole([Role.company, Role.society])], getPortofolioById)
app.post('/', [verifyToken, verifyRole([Role.society])], uploadFile.single("file"), createPortofolio)
app.patch('/:id', [verifyToken, verifyRole([Role.society])], uploadFile.single("file"), updatePortofolio)
app.delete('/:id', [verifyToken, verifyRole([Role.society])], deletePortofolio)

export default app;