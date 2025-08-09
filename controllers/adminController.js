const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const getAdminEvents = async (req, res) => {
    const events = await prisma.event.findMany({
        include: {
            tickets: true,
        },
    });
    res.status(200).json(events);
};

module.exports = { getAdminEvents };
