
import { PrismaClient } from "@prisma/client";
import { Request, Response } from "express";

const prisma = new PrismaClient()


export const getAllRegions = async (req: Request, res: Response) => {
    try {
      const regions = await prisma.regions.findMany();
      
      res.status(201).json({
        status: true,
        data: regions,
				message: `all regions retieved`
      });
    } catch (error) {
      return res.status(400).json({
        status: false,
        message: `error: ${error}`
      })
    }
};

export const getRegionById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const region = await prisma.regions.findUnique({
      where: { id: Number(id) }
    });

    if (!region) {
      return res.status(404).json({ 
        status: false,
        message: "Usregioner not found",
      });
    }

    return res.status(200).json({
      status: false, 
      data: region,
      message: `region id ${id} retrieved`
    });
  } catch (error) {
		return res.status(400).json({
			status: false,
			message: `error: ${error}`
		})
  }
};