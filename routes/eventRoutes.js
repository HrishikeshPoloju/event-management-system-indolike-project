const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { getEvents, createEvent, updateEvent, deleteEvent } = require('../controllers/eventController');
const { protect } = require('../middlewares/authMiddleware');

const prisma = new PrismaClient();
const router = express.Router();

const bookTicket = async (req, res) => {
    const eventId = parseInt(req.params.id);
    const ticket = await prisma.ticket.create({
        data: {
            userId: req.user.id,
            eventId,
        },
    });
    res.status(201).json(ticket);
};

router.get('/', getEvents);
router.post('/', protect, createEvent);
router.put('/:id', protect, updateEvent);
router.delete('/:id', protect, deleteEvent);
router.post('/:id/book', protect, bookTicket);

module.exports = router;
