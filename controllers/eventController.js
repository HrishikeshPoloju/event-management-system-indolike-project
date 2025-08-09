const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const getEvents = async (req, res) => {
    const events = await prisma.event.findMany();
    res.status(200).json(events);
};

const createEvent = async (req, res) => {
    const { title, location, date } = req.body;
    const event = await prisma.event.create({
        data: { title, location, date: new Date(date) },
    });
    res.status(201).json(event);
};

const updateEvent = async (req, res) => {
    const { title, location, date } = req.body;
    const event = await prisma.event.update({
        where: { id: parseInt(req.params.id) },
        data: { title, location, date: new Date(date) },
    });
    res.status(200).json(event);
};

const deleteEvent = async (req, res) => {
    await prisma.event.delete({ where: { id: parseInt(req.params.id) } });
    res.status(204).end();
};

module.exports = { getEvents, createEvent, updateEvent, deleteEvent };
