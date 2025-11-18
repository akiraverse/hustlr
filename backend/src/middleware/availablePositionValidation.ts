import Joi from "joi";
import { NextFunction, Request, Response } from "express";
import { Type } from "@prisma/client";
// ✅ Create schema for adding AvailablePosition
const addAvailablePositionSchema = Joi.object({
  position_name: Joi.string().trim().required(),
  filled: Joi.number().integer().min(0).default(0),
  capacity: Joi.number().integer().min(1).required(),
  salary_min: Joi.number().integer().min(0).required(),
  salary_max: Joi.number().integer().min(Joi.ref("salary_min")).required(),
  location: Joi.string().trim().required(),
  description: Joi.string().trim().required(),
  rules: Joi.string().trim().required(),
  type: Joi.string()
    .valid(Type)
    .default("ONSITE_FULLTIME"),
  skills: Joi.array().items(Joi.string().trim()).min(1).required(),
  submission_start_date: Joi.date().iso().required(),
  submission_end_date: Joi.date().iso().min(Joi.ref("submission_start_date")).required(),
  company_id: Joi.number().integer().required(),
});

// ✅ Schema for editing AvailablePosition
const editAvailablePositionSchema = Joi.object({
  position_name: Joi.string().trim().optional(),
  filled: Joi.number().integer().min(0).optional(),
  capacity: Joi.number().integer().min(1).optional(),
  salary_min: Joi.number().integer().min(0).optional(),
  salary_max: Joi.number().integer().min(0).optional(),
  location: Joi.string().trim().optional(),
  description: Joi.string().trim().optional(),
  rules: Joi.string().trim().optional(),
  type: Joi.string()
    .valid(Type)
    .optional(),
  skills: Joi.array().items(Joi.string().trim()).optional(),
  submission_start_date: Joi.date().iso().optional(),
  submission_end_date: Joi.date().iso().optional(),
  company_id: Joi.number().integer().optional(),
});

// ✅ Middleware validators
export const verifyAddAvailablePosition = (req: Request, res: Response, next: NextFunction) => {
  const { error } = addAvailablePositionSchema.validate(req.body, { abortEarly: false });
  if (error) {
    return res.status(400).json({ status: false, message: error.details.map(it => it.message).join(", ") });
  }
  return next();
};

export const verifyEditAvailablePosition = (req: Request, res: Response, next: NextFunction) => {
  const { error } = editAvailablePositionSchema.validate(req.body, { abortEarly: false });
  if (error) {
    return res.status(400).json({ status: false, message: error.details.map(it => it.message).join(", ") });
  }
  return next();
};
