import { NextFunction, Request, Response } from "express";
import Joi from "joi";

const addDataSchema = Joi.object({
	position_name: Joi.string().required(),
	filled: Joi.number().required(),
	capacity: Joi.number().required(),
	description: Joi.string().required(),
	submission_start_date: Joi.date().iso().required(),
	submission_end_date: Joi.date().iso().required(),
	availablePosition: Joi.optional()
})

const editDataSchema = Joi.object({
	capacity: Joi.number().optional(),
	description: Joi.string().optional(),
	submission_start_date: Joi.date().iso().optional(),
	submission_end_date: Joi.date().iso().optional(),
	availablePosition: Joi.optional()
})


export const verifyAddAvailablePosition = (req: Request, res: Response, next: NextFunction) => {
	const { error } = addDataSchema.validate(req.body, {
		abortEarly: false
	})

	if (error) {
		return res.status(500).json({
			status: false, 
			message: error.details.map(it => it.message).join()
		})
	}

	return next()
}

export const verifyEditAvailablePosition = (req: Request, res: Response, next: NextFunction) => {
	const { error } = editDataSchema.validate(req.body, {
		abortEarly: false
	})

	if (error) {
		return res.status(500).json({
			status: false, 
			message: error.details.map(it => it.message).join()
		})
	}

	return next()
}