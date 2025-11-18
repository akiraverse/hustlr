// src/middleware/optionalVerifyToken.ts
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export interface DecodedUser {
  id: string;
  email: string;
  role: 'company' | 'user' | 'admin'; // adjust as needed
}

const optionalVerifyToken = (req: Request, _res: Response, next: NextFunction): void => {
	const authHeader = req.headers['authorization'];
	if (!authHeader) return next();

	const token = authHeader.split(' ')[1];
	if (!token) return next();

	jwt.verify(token, process.env.JWT_SECRET as string, (err, decoded) => {
		if (!err && decoded && typeof decoded === 'object') {
			(req as any).user = decoded as DecodedUser;
		}
		next();
	});
};

export default optionalVerifyToken;
