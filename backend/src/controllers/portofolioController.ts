import { Request, Response } from "express";
import { PrismaClient, Prisma } from "@prisma/client";
import fs from "fs";
import { BASE_URL } from "../global";
import { Category } from "@prisma/client";

const prisma = new PrismaClient();

export const getAllPortofolio = async (req: Request, res: Response) => {

	const { search } = req.query
	const user = (req as any).user

	try {
		if (user.role == "company") {
			const allPortofolio = await prisma.portofolio.findMany({
				where: {
					description: {contains: search?.toString() || ""}
				}
			})

			return res.status(201).json({
				status: true,
				data: allPortofolio,
				message: `all avaialable positions retieved`
			})

		} else if (user.role == "society") {

			const findSociety = await prisma.society.findUnique({
				where: {user_id: Number((req as any).user.id)}
			})

			const allPortofolio = await prisma.portofolio.findMany({
				where: {
					society_id: Number(findSociety?.id),
					description: {contains: search?.toString() || ""}
				}
			})

			return res.status(201).json({
				status: true,
				data: allPortofolio,
				message: `all avaialable positions retieved`
			})

		}
		
	} catch (error) {
		return res.status(400).json({
			status: false,
			message: `error: ${error}`
		})
	}
}

export const getPortofolioById = async (req: Request, res: Response) => {
	const {id} = req.params 

	try {
		const portofolio = await prisma.portofolio.findUnique({
			where: { id: Number(id) }
		})


		if (portofolio) {
			return res.status(404).json({
				status: false,
				message: `user not found`
			})
		}

		return res.status(201).json({
			status: true,
			data: portofolio,
			message: `portofolio retrieved`

		})
	} catch (error) {
		return res.status(400).json({
			status: false,
			message: `error: ${error}`
		})
	}
}

export const createPortofolio = async (req: Request, res: Response) => {
	try {
		const { title, skills, description, link, category } = req.body 

		const findSociety = await prisma.society.findFirst({
			where: {user_id: Number((req as any).user?.id)}
		})

		if (!findSociety) {
			return res.status(400).json({
				status: false, 
				message: `society does not exists`
			})
		} else if (findSociety) {
			let filename = ""
			if (req.file) filename = req.file.filename

			const portofolio = await prisma.portofolio.create({
				data: {
					title: title,
					skills: JSON.parse(skills),
					description: description,
					link: link,
					category: category as Category,
					file: filename,
					society_id: findSociety.id
				}
			})

			return res.status(201).json({
				status: true,
				data: portofolio,
				message: `portofolio created`
			})
		}
	} catch (error) {
		return res.status(400).json({
			status: false,
			message: `error: ${error}`
		})
	}
}

export const updatePortofolio = async (req: Request, res: Response) => {
	const { id } = req.params 
		const { title, skills, description, link, category } = req.body 

	try {
		const portofolio = await prisma.portofolio.findUnique({
			where: {id: Number(id)}
		})

		if (!portofolio) {
			return res.status(404).json({
				status: false,
				message: `portofolio not found`
			})
		}

		let filename = ""
		if (req.file) {
			filename = req.file.filename
			let path = `${BASE_URL}/../public/uploads/${portofolio?.file}`
			let exists = fs.existsSync(path)
			if (exists && portofolio?.file !== ``) fs.unlinkSync(path)
		}

		const updatedPortofolio = await prisma.portofolio.update({
			where: { id: Number(id) },
			data: {
				title: title || portofolio.title,
				skills: JSON.parse(skills) || portofolio.skills,
				description: description || portofolio.description,
				link: link || portofolio.link,
				category: category as Category || portofolio.category,
				file: filename || portofolio.file,
			}
		})

		return res.status(201).json({
			status: true,
			data: updatedPortofolio,
			message: `portofolio updated`
		})
	} catch (error) {
		return res.status(400).json({
			status: false,
			message: `error: ${error}`
		})
	}
}

export const deletePortofolio = async (req: Request, res: Response) => {
	const {id} = req.params 

	try {
		const portofolio = await prisma.portofolio.findFirst({
			where: {id: Number(id)}
		})

		if (!portofolio) {
			return res.status(404).json({
				status: false,
				message: `portofolio not found`
			})
		}

		const deletedPortofolio = await prisma.portofolio.delete({
			where: {id: Number(id)}
		})

		return res.status(201).json({
			status: true, 
			data: deletedPortofolio,
			message: `user deleted`
		})
	} catch (error) {
		return res.status(400).json({
			status: false,
			message: `error: ${error}`
		})
	}
}