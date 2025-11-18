import express from "express"
import cors from "cors"
import path from "path"
import swaggerJSDoc from "swagger-jsdoc"
import swaggerUi from "swagger-ui-express"

import userRoute from "./routes/userRoute"
import portofolioRoute from "./routes/portofolioRoute"
import availablePositionRoute from "./routes/availablePositionRoute"
import positionAppliedRoute from "./routes/positionAppliedRoute"
import regionRoute from "./routes/regionRoute"
// import aiRoute from "./routes/aiRoute"

const app = express()
app.use(cors())
app.use(express.json())

// ❌ REMOVE THIS LINE:
// app.use(express.json())

export const PORT = process.env.PORT || 8000

// Swagger setup...
const swaggerOptions = {
	swaggerDefinition: {
		openapi: '2.0.0',
		info: {
			title: 'Job Seeker',
			version: '1.0.0',
			description: 'API documentation for Job Seeker'
		},
		servers: [
			{
				url: `http://localhost:${PORT}`
			}
		],
		components: {
			securitySchemes: {
				bearerAuth: {
					type: 'http',
					scheme: 'bearer',
					bearerFormat: 'JWT'
				}
			}
		},
		security: [{ bearerAuth: [] }]
	},
	apis: ['./src/routers/*.ts'],
}

const swaggerDocs = swaggerJSDoc(swaggerOptions)

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs))

// ✅ Routes FIRST (before body parsers)
app.use('/user', userRoute)
app.use('/portofolio', portofolioRoute)
app.use('/available-position', availablePositionRoute)
app.use('/position-applied', positionAppliedRoute)
app.use('/region', regionRoute)
// app.use('/ai', aiRoute)  // ✅ ADD THIS

// // ✅ Body parsers AFTER routes
app.use(express.urlencoded({ extended: true }))

app.use(express.static(path.join(__dirname, '..', 'public')));

app.listen(PORT, () => {
	console.log(`listening at http://localhost:${PORT}`)
})