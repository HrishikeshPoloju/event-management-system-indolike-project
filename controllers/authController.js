const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');
const generateToken = require('../utils/generateToken');

const prisma = new PrismaClient();

const registerUser = async (req, res) => {
    const { username, email, password } = req.body;

    const userExists = await prisma.user.findUnique({ where: { email } });
    if (userExists) return res.status(400).json({ message: 'User already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
        data: {
            username,
            email,
            password: hashedPassword,
        },
    });

    res.status(201).json({
        id: user.id,
        username: user.username,
        email: user.email,
        token: generateToken(user.id),
    });
};

const loginUser = async (req, res) => {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

    res.status(200).json({
        id: user.id,
        username: user.username,
        email: user.email,
        token: generateToken(user.id, user.isAdmin),
    });
};

module.exports = { registerUser, loginUser };
