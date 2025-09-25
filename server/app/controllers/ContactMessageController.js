const ContactMessage = require('../models/ContactMessage');
const sendEmail = require('../utils/sendEmail');
const User = require('../models/User');

class ContactMessageController {
    // Render contact messages page for admin
    async renderContactMessagesPage(req, res) {
        try {
            const contactMessages = await ContactMessage.find().sort({ createdAt: -1 });
            res.render('admin/contact-messages', { contactMessages, user: req.user });
        } catch (err) {
            res.status(500).render('admin/contact-messages', { contactMessages: [], error: 'Server error', user: req.user });
        }
    }
    async submitMessage(req, res) {
        try {
            const { name, email, subject, message } = req.body;
            if (!name || !email || !subject || !message) {
                return res.status(400).json({ message: 'All fields are required' });
            }
            // If user is authenticated, attach user id
            const userId = req.user ? req.user._id : undefined;
            const contactMsg = new ContactMessage({
                user: userId,
                name,
                email,
                subject,
                message
            });
            await contactMsg.save();

            // Automated confirmation email content:
            // Subject: Contact Message Received
            // Body:
            // Hello [name],
            // Thank you for contacting us. We have received your message and will respond as soon as possible.
            // Subject: [subject]
            // Message: [message]

            await sendEmail(
                email,
                'Contact Message Received',
                `Hello ${name},\n\nThank you for contacting us. We have received your message and will respond as soon as possible.\n\nSubject: ${subject}\nMessage: ${message}`
            );

            res.status(201).json({ message: 'Message submitted successfully', contactMsg });
        } catch (err) {
            res.status(500).json({ message: 'Server error' });
        }
    }

    // Admin responds to a contact message
    async respondToMessage(req, res) {
        try {
            const { id } = req.params;
            const { response } = req.body;
            if (!response) {
                return res.status(400).json({ message: 'Response message is required' });
            }
            const contactMsg = await ContactMessage.findById(id);
            if (!contactMsg) {
                return res.status(404).json({ message: 'Contact message not found' });
            }
            contactMsg.adminResponse = response;
            contactMsg.status = 'responded';
            contactMsg.respondedAt = new Date();
            await contactMsg.save();

            // Send admin response to user
            await sendEmail(
                contactMsg.email,
                'Response to Your Contact Message',
                `Hello ${contactMsg.name},\n\nWe have responded to your message:\n\nSubject: ${contactMsg.subject}\nYour Message: ${contactMsg.message}\n\nAdmin Response: ${response}\n\nThank you for reaching out!`
            );

            res.json({ message: 'Response sent to user', contactMsg });
        } catch (err) {
            res.status(500).json({ message: 'Server error' });
        }
    }
}

module.exports = new ContactMessageController();
