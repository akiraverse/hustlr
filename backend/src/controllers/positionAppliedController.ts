import { Request, Response } from "express";
import { PrismaClient, Status } from "@prisma/client";
import { Role } from "@prisma/client";
import dayjs from "dayjs";

const prisma = new PrismaClient()

export const getAllPositionedApplied = async (req: Request, res: Response) => {

	const user = (req as any).user;

	try {
		if (user.role == Role.society) {
			const { queryJobId } = req.query

			const findSociety = await prisma.society.findUnique({
				where: { 
					user_id: Number((req as any).user.id)
				}
			})

			console.log({ queryJobId, type: typeof queryJobId });


			const allPositionApplied = await prisma.positionApplied.findMany({
				where: { 
					society_id: Number(findSociety?.id),
					...(queryJobId && {
					available_position: Number(queryJobId),
					})
				},
				include: {
					availablePosition: {
						include: {
							company: {
								include: {
									user: {
										select: {
											id: true,
											name: true
										}
									}
								}
							}
						}
					}
				}
			})

			return res.status(201).json({
				status: true,
				data: allPositionApplied,
				message: `position applied retrieved`
			})

		} else if (user.role == "company") {

			const findCompany = await prisma.company.findUnique({
				where: { 
					user_id: Number((req as any).user.id)
				}
			})

			const allPositionApplied = await prisma.positionApplied.findMany({
				where: { 
					company_id: Number(findCompany?.id)
				},
				include: {
					availablePosition: true,
					society: {
						include: {
							user: true
						}
					}
				}
			})

			return res.status(201).json({
				status: true,
				data: allPositionApplied,
				message: `positions applied retrieved`
			})

		}

	} catch (error) {

		return res.status(500).json({
			status: false,
			message: `error: ${error}`
		});

	}
}

export const getPositionedAppliedById = async (req: Request, res: Response) => {

	const {id} = req.params
	const user = (req as any).user


	try {
		
		if (user.role == Role.society) {

			const findSociety = await prisma.society.findUnique({
				where: { 
					user_id: Number((req as any).user.id)
				}
			})

			const allPositionApplied = await prisma.positionApplied.findUnique({
				where: {
					id: Number(id), 
					society_id: Number(findSociety?.id)
				},
				include: {
					availablePosition: {
						include: {
							company: {
								include: {
									user: true
								}
							}
							
						}
					},
					society: {
						include: {
							portofolio: true,
							user: true
						}
					}
				}
			});

			return res.status(201).json({
				status: true,
				data: allPositionApplied,
				message: `position applied retrieved`
			})

		} else if (user.role == "company") {

			const findCompany = await prisma.company.findUnique({
				where: { 
					user_id: Number((req as any).user.id)
				}
			})

			const allPositionApplied = await prisma.positionApplied.findUnique({
				where: { 
					id: Number(id),
					company_id: Number(findCompany?.id)
				},
				include: {
					availablePosition: true,
					society: {
						include: {
							user: true
						}
					}
				}
			})

			return res.status(201).json({
				status: true,
				data: allPositionApplied,
				message: `positions applied retrieved`
			})

		}
	} catch (error) {
		return res.status(500).json({
			status: false, 
			message: `error: ${error}`
		})
	}
}

export const createPositionedApplied = async (req: Request, res: Response) => {
	const { available_position } = req.body;
	const loggedInId = Number((req as any).user?.id);

	try {

		const findSociety = await prisma.society.findUnique({
			where: {user_id: loggedInId}
		})

		const selectedAvailablePosition = await prisma.availablePosition.findUnique({
			where: {id: Number(available_position)}
		})


		const findPositionApplied = await prisma.positionApplied.findFirst({
			where: {
				available_position: Number(available_position),
				society_id: Number(findSociety?.id),
			}
		}) 

		if (findPositionApplied) {
			return res.status(201).json({
				status: false,
				message: `you have applied for this`
			})
		}

		const positionedApplied = await prisma.positionApplied.create({
			data: {
				available_position: Number(available_position),
				society_id: Number(findSociety?.id),
				company_id: Number(selectedAvailablePosition?.company_id)
			},
			include: {
				availablePosition: true,
				society: true
			}
		})

		return res.status(201).json({
			status: true, 
			data: positionedApplied,
			message: `new position applied created`,
		})

	} catch (error) {
		res.status(400).json({
			status: false,
			message: `error: ${error}`
		})
	}
}

export const updatePositionApplied = async (req: Request, res: Response) => {
	const { id } = req.params
	const { status } = req.body

	try {
		const findPositionApplied = await prisma.positionApplied.findFirst({
			where: {id: Number(id)}
		})

		if (!findPositionApplied) {
			return res.status(404).json({
				status: false, 
				message: `position applied not found`
			})
		}

		let selectedAvailablePositionId = Number(findPositionApplied.available_position);

		if (findPositionApplied.status == 'ACCEPTED') {
			return res.status(400).json({
				status: false, 
				message: `you have been accepted at ${selectedAvailablePositionId}`
			})
		}

		const updatedPositionApplied = await prisma.positionApplied.update({
			where: {id: Number(id)},
			data: {
				available_position: selectedAvailablePositionId,
				status: status
			},
			include: {
				availablePosition: true,
				society: true
			}
		})

		const selectedAvailablePosition = await prisma.availablePosition.findFirst({
			where: {id: selectedAvailablePositionId}
		})

		if ((status === "ACCEPTED") && 
			(Number(selectedAvailablePosition?.filled) <= Number(selectedAvailablePosition?.capacity))) {
			return await prisma.availablePosition.update({
				where: {id: selectedAvailablePositionId},
				data: {
					filled: { increment: 1 }
				}
			})
		}

		return res.status(201).json({
			status: true,
			data: updatedPositionApplied,
			message: `position applied id ${id} is updated`
		})
	} catch (error) {
		return res.status(400).json({
			status: false,
			message: `error: ${error}`
		})
	}
}

export const deletePositionApplied = async (req: Request, res: Response) => {
	const {id} = req.params 
	const loggedInId = Number((req as any).user.id);

	try {
		const findPositionApplied = await prisma.positionApplied.findUnique({
			where: { id: Number(id) },
			include: {
				availablePosition: true // include to get related job info
			}
		});

		if (!findPositionApplied) {
			return res.status(404).json({
				status: false,
				message: `Position applied not found`
			});
		}

		const loggedInId = (req as any).user.id;

		if ((req as any).user?.role == Role.society) {
			const findSociety = await prisma.society.findUnique({
				where: { user_id: loggedInId }
			});

			if (Number(findPositionApplied.society_id) !== Number(findSociety?.id)) {
				return res.status(403).json({
					status: false,
					message: `You cannot delete other people's application`
				});
			}
		} else if ((req as any).user?.role == Role.company) {
			const findCompany = await prisma.company.findUnique({
				where: { user_id: loggedInId }
			});

			if (Number(findPositionApplied.company_id) !== Number(findCompany?.id)) {
				return res.status(403).json({
					status: false,
					message: `You cannot delete other company's application`
				});
			}
		}

		if (
			findPositionApplied.status === Status.ACCEPTED || findPositionApplied.status === Status.NOT_ACCEPTED &&
			(req as any).user.role !== Role.company
		) {
			return res.status(403).json({
				status: false,
				message: `You are already accepted/not-accepted. You need to contact the company to delete it.`
			});
		}

		// ✅ Delete and decrement filled count safely in a transaction
		const deletePositionApplied = await prisma.$transaction(async (tx) => {
			// 1. Delete the application
			const deleted = await tx.positionApplied.delete({
				where: { id: Number(id) },
			});

			// 2. Decrease filled count by 1 (but not below 0)
			if (findPositionApplied.available_position && findPositionApplied.status !== Status.PENDING) {
				await tx.availablePosition.update({
					where: { id: findPositionApplied.available_position },
					data: {
						filled: {
							decrement: 1
						}
					}
				});
			}

			return deleted;
		});

		return res.status(200).json({
			status: true,
			data: deletePositionApplied,
			message: `Position applied id ${id} deleted successfully`
		});

	} catch (error) {
		return res.status(400).json({
			status: false,
			message: `error: ${error}`
		})
	}
}

