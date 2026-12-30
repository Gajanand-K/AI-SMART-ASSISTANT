
const Conversation = require('../models/Conversation');
const { generateAIResponse } = require('../services/geminiService');

// Send a new message
const sendMessage = async (req, res) => {
    try {
        const { message, conversationId } = req.body;

        if (!message || !message.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Please enter a message.'
            });
        }

        let conversation;

        if (conversationId) {
            conversation = await Conversation.findOne({
                _id: conversationId,
                user: req.user._id
            });

            if (!conversation) {
                return res.status(404).json({
                    success: false,
                    message: 'Conversation not found.'
                });
            }
        } else {
            conversation = new Conversation({
                user: req.user._id,
                title: message.trim().substring(0, 40)
            });
        }

        conversation.messages.push({
            role: 'user',
            content: message.trim()
        });

        const conversationHistory = conversation.messages.slice(0, -1);

const aiResponse = await generateAIResponse(
    message.trim(),
    conversationHistory
);

        conversation.messages.push({
            role: 'assistant',
            content: aiResponse
        });

        await conversation.save();

        res.status(200).json({
            success: true,
            conversationId: conversation._id,
            response: aiResponse
        });

    } catch (error) {
        console.error('Chat Controller Error:', error.message);

        res.status(500).json({
            success: false,
            message: 'Unable to process your message.'
        });
    }
};

// Get all conversations
const getConversations = async (req, res) => {
    try {
        const conversations = await Conversation.find({
            user: req.user._id
        })
            .select('title createdAt updatedAt')
            .sort({ updatedAt: -1 });

        res.status(200).json({
            success: true,
            conversations
        });

    } catch (error) {
        console.error('History Error:', error.message);

        res.status(500).json({
            success: false,
            message: 'Unable to retrieve chat history.'
        });
    }
};

// Get a specific conversation
const getConversationById = async (req, res) => {
    try {
        const conversation = await Conversation.findOne({
            _id: req.params.id,
            user: req.user._id
        });

        if (!conversation) {
            return res.status(404).json({
                success: false,
                message: 'Conversation not found.'
            });
        }

        res.status(200).json({
            success: true,
            conversation
        });

    } catch (error) {
        console.error('Get Conversation Error:', error.message);

        res.status(500).json({
            success: false,
            message: 'Unable to retrieve conversation.'
        });
    }
};

// Delete a specific conversation
const deleteConversation = async (req, res) => {
    try {
        const conversation = await Conversation.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id
        });

        if (!conversation) {
            return res.status(404).json({
                success: false,
                message: 'Conversation not found.'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Conversation deleted successfully.'
        });

    } catch (error) {
        console.error('Delete Conversation Error:', error.message);

        res.status(500).json({
            success: false,
            message: 'Unable to delete conversation.'
        });
    }
};
// Delete all conversations belonging to the logged-in user
const deleteAllConversations = async (req, res) => {
    try {
        await Conversation.deleteMany({
            user: req.user._id
        });

        res.status(200).json({
            success: true,
            message: 'All conversations deleted successfully.'
        });

    } catch (error) {
        console.error('Delete All Conversations Error:', error.message);

        res.status(500).json({
            success: false,
            message: 'Unable to delete all conversations.'
        });
    }
};
// Export all functions
module.exports = {
    sendMessage,
    getConversations,
    getConversationById,
    deleteConversation,
    deleteAllConversations
};
