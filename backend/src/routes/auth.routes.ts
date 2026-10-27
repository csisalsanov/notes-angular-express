import {Router} from "express";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const router = Router();

const JWT_SECRET = process.env.JWT_SECRET ?? 'super-secret-key-12345';

const USERS: any[] = [];

router.post('/login', async (req, res) => {
    const {username, password} = req.body;

    if (!username?.trim() || !password?.trim()) {
        res.status(400).json({ success: false, message: 'Логин и пароль обязательны' });
        return;
    }

    const user = USERS.find((u) => u.username === username.trim());

    if (!user) {
        res.status(401).json({ success: false, message: 'Неверный логин' });
        return;
    }

    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

    if (!isPasswordValid) {
        res.status(401).json({ success: false, message: 'Неверный пароль' });
        return;
    }

    const token = jwt.sign({userId: user.id, userName: user.username}, JWT_SECRET, {expiresIn: '1h'});

    res.json({
        success: true,
        data: {
            username: user.username,
            token,
        }
    });
});

router.post('/register', async (req, res) => {
    try {
        const {username, password} = req.body;
        const userExists = USERS.find(u => u.username === username.trim());

        if(userExists) {
            res.status(401).json({ success: false, message: 'Этот логин уже занят' });
        }

        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);

        const newUser = {
            id: Date.now().toString(),
            username: username.trim(),
            passwordHash,
        }

        USERS.push(newUser);

        res.status(201).json({ success: true, message: 'Пользователь успешно зарегистрирован' });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Ошибка на сервере при регистрации' });
    }


})

export default router;