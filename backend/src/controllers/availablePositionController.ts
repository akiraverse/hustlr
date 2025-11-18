import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { Type } from "@prisma/client";
import dayjs from "dayjs";
import utc from 'dayjs/plugin/utc.js';
import timezone from 'dayjs/plugin/timezone.js';

dayjs.extend(utc)
dayjs.extend(timezone)

const prisma = new PrismaClient();

export const getAllAvailablePosition = async (req: Request, res: Response) => {
	const {searchJob} = req.query
	const {searchType} = req.query
	const {searchLocation} = req.query
	const user = (req as any).user

	try {
		if (user.role === "company") {
			const findCompany = await prisma.company.findUnique({
				where: {
					user_id: Number(user.id)
				}
			})

			const allAvailablePosition = await prisma.availablePosition.findMany({
				where: {
					company_id: Number(findCompany?.id),
					...(searchJob && {
						position_name: {
						contains: searchJob.toString() || "",
						mode: "insensitive"
						}
					}),
					...(searchType && {
						type: searchType as Type, // or type: { in: [searchType] } for single value
					}),
					...(searchLocation && {
						location: {
						contains: searchLocation.toString() || "",
						mode: "insensitive"
						}
					})
				},
				include: {
					company: {
						include: {
							user: true
						}
					}
				}
			})

			return res.status(201).json({
				status: true,
				data: allAvailablePosition,
				message: `all avaialable positions retieved`
			})
		} else if (user.role == "society") {
			const allAvailablePosition = await prisma.availablePosition.findMany({
				where: {
					...(searchJob && {
						position_name: {
						contains: searchJob.toString() || "",
						mode: "insensitive"
						}
					}),
					...(searchType && {
						type: searchType as Type, // or type: { in: [searchType] } for single value
					}),
					...(searchLocation && {
						location: {
						contains: searchLocation.toString() || "",
						mode: "insensitive"
						}
					})
				},
				include: {
					company: {
						include: {
							user: true
						}
					}
				}
			})

			return res.status(201).json({
				status: true,
				data: allAvailablePosition,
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

export const getAvailablePositionById = async (req: Request, res: Response) => {
	const {id} = req.params

	try {
		const availablePositionById = await prisma.availablePosition.findUnique({
			where: {
				id: Number(id)
			}
		})

		if (!availablePositionById) {
			return res.status(403).json({
				status: true,
				data: availablePositionById,
				message: `no position retrieved`
			})
		}
		const today = dayjs().utcOffset(420)
		const submission_start_date = dayjs(availablePositionById?.submission_start_date)
		const submission_end_date = dayjs(availablePositionById?.submission_end_date)

		let jobStatus = "";
		let message = "still opens";

		// Upcoming
		if ((today.isBefore(submission_start_date)) || (today.isAfter(submission_end_date))) {
			if (today.isBefore(submission_start_date)) {
				const daysLeft = submission_start_date.diff(today, "day");
				jobStatus = "upcoming";
				message = `Applications will open in ${daysLeft} day(s).`;
			} else if (today.isAfter(submission_end_date)) {
				jobStatus = "closed";
				message = `Applications is closed.`;
			}

			return res.status(201).json({
				status: true,
				jobStatus: jobStatus,
				message: message,
				data: availablePositionById
			});
		} else if (submission_end_date.isAfter(today) && submission_end_date.diff(today, 'minutes') <= 24 * 60 - 1) {
			jobStatus = "last_day";
			message = `${Math.round(submission_end_date.diff(today, 'minutes') / 60)} hours left before application close`;
		}

		return res.status(201).json({
			status: true,
			jobStatus: jobStatus,
			today: today,
			message: message || "available position is retrieved",
			data: availablePositionById
		})
	} catch (error) {
		return res.status(400).json({
			status: false,
			message: `error: ${error}`
		})
	}
}

export const createAvailablePosition = async (req: Request, res: Response) => {
	const { position_name, capacity, salary_min, salary_max, location, type, skills, description, rules, submission_start_date, submission_end_date } = req.body 
	const loggedInId = Number((req as any).user?.id);

	try {

		const findCompany = await prisma.company.findUnique({
			where: {user_id: loggedInId}
		})

		const availablePosition = await prisma.availablePosition.create({
			data: {
				company_id: Number(findCompany?.id),
				position_name: position_name,
				filled: 0, 
				capacity: Number(capacity), 
				salary_min: salary_min,
				salary_max: salary_max,
				location: location,
				description: description, 
				rules: rules,
				type: Type[type as keyof typeof Type],
				skills: skills,
				submission_start_date: new Date(submission_start_date),
				submission_end_date: new Date(submission_end_date),
			}
		})

		// put the code here

		return res.status(201).json({
			status: true, 
			data: availablePosition,
			message: `${position_name} position is created`
		})
	} catch (error) {
		return res.status(400).json({
			status: false,
			message: `error: ${error}`
		})
	}
}

export const updateAvailablePosition = async (req: Request, res: Response) => {
	const { id } = req.params;
	const {
		position_name,
		capacity,
		salary_min,
		salary_max,
		location,
		description,
		rules,
		type,
		skills,
		submission_start_date,
		submission_end_date
	} = req.body;

	const loggedInId = Number((req as any).user?.id);

	try {
		// 1️⃣ Find the position
		const availablePosition = await prisma.availablePosition.findUnique({
			where: { id: Number(id) },
		});

		if (!availablePosition) {
			return res.status(404).json({
				status: false,
				message: `Position not found`,
			});
		}

		// 2️⃣ Verify user is company owner
		const findCompany = await prisma.company.findUnique({
			where: { user_id: loggedInId },
		});

		if (!findCompany) {
			return res.status(403).json({
				status: false,
				message: `Company not found for this user`,
			});
		}

		if (Number(findCompany.id) !== Number(availablePosition.company_id)) {
			return res.status(403).json({
				status: false,
				message: `You are not authorized to update another company's position`,
			});
		}

		// 3️⃣ Validate capacity vs filled
		if (Number(availablePosition.filled) > Number(capacity)) {
			return res.status(400).json({
				status: false,
				message: `Filled value cannot exceed capacity`,
			});
		}

		// 4️⃣ Perform the update
		const updatedAvailablePosition = await prisma.availablePosition.update({
			where: { id: Number(id) },
			data: {
				position_name: position_name ?? availablePosition.position_name,
				location: location ?? availablePosition.location,
				description: description ?? availablePosition.description,
				rules: rules ?? availablePosition.rules,
				type: type ?? availablePosition.type,
				skills: Array.isArray(skills) ? skills : availablePosition.skills
			},
		});

		return res.status(200).json({
			status: true,
			message: `Position updated successfully`,
			data: updatedAvailablePosition,
		});
	} catch (error) {
		console.error("Error updating position:", error);
		return res.status(500).json({
			status: false,
			message: `Internal server error`,
			error: error instanceof Error ? error.message : error,
		});
	}

}

export const deleteAvailablePosition = async (req: Request, res: Response) => {
	const { id } = req.params 
	const loggedInId = Number((req as any).user?.id)

	try {
		const availabalePosition = await prisma.availablePosition.findFirst({
			where: {id: Number(id)}
		})

		if (!availabalePosition) {
			return res.status(404).json({
				status: false,
				message: `position not found`
			})
		}

		const findCompany = await prisma.company.findUnique({
			where: {user_id: loggedInId}
		})

		if (Number(findCompany?.id) != Number(availabalePosition?.company_id)) {
			return res.status(403).json({
				status: false, 
				message: `you could not update other company's job positions`
			})
		}

		const deletedAvailablePosition = await prisma.availablePosition.delete({
			where: {id: Number(id)}
		})

		return res.status(201).json({
			status: true, 
			data: deletedAvailablePosition,
			message: 'positioned is deleted'
		})
	} catch (error) {
		return res.status(400).json({
			status: false,
			message: `error: ${error}`
		})
	}
}