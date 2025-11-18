import { PrismaClient, Role } from "@prisma/client";
import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { sign } from "jsonwebtoken";
import { SECRET } from "../global";
import md5 from "md5";

const prisma = new PrismaClient();

export const getAllUser = async (req: Request, res: Response) => {
    try {
      const users = await prisma.user.findMany({
        include: {
          society: true,
          company: true
        }
      });
      res.status(201).json({
        status: true,
        data: users,
				message: `all users retieved`
      });
    } catch (error) {
      return res.status(400).json({
        status: false,
        message: `error: ${error}`
      })
    }
};

export const getUserById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const user = await prisma.user.findUnique({
      where: { id: Number(id) },
      include: {
        society: {
          include: {
            portofolio: true
          }
        },
        company: true
      }
    });

    if (!user) {
      return res.status(404).json({ 
        status: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      status: false, 
      data: user,
      message: `user id ${id} retrieved`
    });
  } catch (error) {
		return res.status(400).json({
			status: false,
			message: `error: ${error}`
		})
  }
};

export const createUser = async (req: Request, res: Response) => {
  try {
    const {
      name,
      email,
      password,
      role,
      address,
      phone,
      description,
      city_region,
      date_of_birth,
      gender
    } = req.body;

    const file = req.file ? req.file.filename : null;

    if (!name || !email || !password || !role) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const userData: any = {
      name,
      email,
      password: md5(password),
      role
    };

    if (role === Role.society) {
      userData.society = {
        create: {
          address,
          phone,
          date_of_birth: new Date(date_of_birth),
          gender,
          city_region,
          file
        }
      };
    } else if (role === Role.company) {
      userData.company = {
        create: {
          address,
          phone,
          description,
          file
        }
      };
    }

    const user = await prisma.user.create({
      data: userData,
      include: { society: true, company: true }
    });

    return res.status(201).json({
      status: true, 
      data: user,
      message: `a user has been created`
    });
  } catch (error) {
    console.error(error);
		return res.status(400).json({
			status: false,
			message: `error: ${error}`
		})
  }
};

export const updateUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const {
      name,
      email,
      password,
      address,
      phone,
      description,
      city_region,
      date_of_birth,
      gender
    } = req.body;

    const file = req.file ? req.file.filename : undefined;

    const user = await prisma.user.findUnique({
      where: { id: Number(id) },
      include: { society: true, company: true }
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const updatedData: any = {
      name: name || user.name,
      email: email || user.email,
      password: password ? bcrypt.hashSync(password, 10) : user.password
    };

    if (user.role === Role.society) {
      updatedData.society = {
        update: {
          address: address || user.society?.address,
          phone: phone || user.society?.phone,
          date_of_birth: date_of_birth
            ? new Date(date_of_birth)
            : user.society?.date_of_birth,
          gender: gender || user.society?.gender,
          city_region: city_region || user.society?.city_region,
          file: file || user.society?.file
        }
      };
    } else if (user.role === Role.company) {
      updatedData.company = {
        update: {
          address: address || user.company?.address,
          phone: phone || user.company?.phone,
          description: description || user.company?.description,
          file: file || user.company?.file
        }
      };
    }

    const updatedUser = await prisma.user.update({
      where: { id: Number(id) },
      data: updatedData,
      include: { society: true, company: true }
    });

    return res.status(200).json({
      status: true, 
      data: updatedUser, 
      message: `a user has been updated`
    });
  } catch (error) {
		return res.status(400).json({
			status: false,
			message: `error: ${error}`
		})
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const user = await prisma.user.findUnique({ where: { id: Number(id) } });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const deletedUser = await prisma.user.delete({ where: { id: Number(id) } });

    return res.status(200).json({ 
      status: true, 
      data: deletedUser,
      message: "User deleted successfully" 
    });
  } catch (error) {
		return res.status(400).json({
			status: false,
			message: `error: ${error}`
		})
  }
};

export const authentication = async (req: Request, res: Response) => {
	try {
		const { email, password } = req.body /** get requested data (data has been sent from request) */

		/** find a valid admin based on username and password */
		const findUser = await prisma.user.findFirst({
			where: { email, password: md5(password) }
		})

		/** check is admin exists */
		if (!findUser) res
			.status(200)
			.json({ status: false, logged: false, message: `Email or password is invalid` })

		let data = {
			id: findUser?.id,
			name: findUser?.name,
			email: findUser?.email,
			role: findUser?.role
		}

		/** define payload to generate token */
		let payload = JSON.stringify(data)

		/** generate token */
		let token = sign(payload, SECRET || "joss")

		return res.status(201).json({ 
      status: true, 
      logged: true, 
      data: data, 
      message: `Login Success`, 
      token: token 
    })
	} catch (error) {
		return res.status(400).json({
			status: false,
			message: `error: ${error}`
		})
	}
}
