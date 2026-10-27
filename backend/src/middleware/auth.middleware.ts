import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export interface AuthenticatedRequest extends Request {
    user?: { userId: string; username: string };
}

const JWT_SECRET = process.env.JWT_SECRET ?? 'super-secret-key-12345';

export const authGuard = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        res.status(401).json({
            success: false,
            message: 'Доступ запрещен. Отсутствует токен авторизации.'
        });
        return;
    }
    const token = authHeader.split(' ')[1];

    try{
        // 4. Записываем расшифрованные данные пользователя в объект запроса `req`
        req.user =  jwt.verify(token, JWT_SECRET) as { userId: string; username: string };

        next(); // Пропускаем запрос к заметкам
    } catch(err) {
        res.status(403).json({
            success: false,
            message: 'Недействительный или просроченный токен.'
        });
        return;
    }
};