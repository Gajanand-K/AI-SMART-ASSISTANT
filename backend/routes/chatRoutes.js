
const express = require('express');
const router = express.Router();

const {
    sendMessage,
    getConversations,
    getConversationById,
    deleteConversation,
    deleteAllConversations
} = require('../controllers/chatController');

const { protect } = require('../middleware/authMiddleware');

// Send a new message
router.post('/', protect, sendMessage);

// Get conversation history
router.get('/history', protect, getConversations);

// Open a specific conversation
router.get('/:id', protect, getConversationById);
router.delete('/history/all', protect, deleteAllConversations);
// Delete a specific conversation
router.delete('/:id', protect, deleteConversation);

module.exports = router;
