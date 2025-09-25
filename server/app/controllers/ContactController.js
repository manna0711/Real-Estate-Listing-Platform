const ContactSubmission = require('../models/ContactSubmission');
const User = require('../models/User');
const Property = require('../models/Property');
const sendEmail = require('../utils/sendEmail');


class ContactController {

    async submitContact(req, res) {
        try {
            const { property, agent, name, email, message } = req.body;
            if (!property || !agent || !name || !email || !message) {
                return res.status(400).json({ message: 'All fields are required' });
            }
            const contactData = {
                property,
                agent,
                name,
                email,
                message
            };
            // If user is authenticated, set buyer field
            if (req.user && req.user._id) {
                contactData.buyer = req.user._id;
            }
            const contact = new ContactSubmission(contactData);
            await contact.save();

            // Fetch agent and property details for email
            const agentUser = await User.findById(agent);
            const propertyObj = await Property.findById(property);

            if (agentUser && propertyObj) {
                await sendEmail(
                    agentUser.email,
                    'New Buyer Interest in Your Property',
                    `Hello ${agentUser.name},\n\nYou have a new inquiry for your property "${propertyObj.title}".\n\nBuyer Name: ${name}\nBuyer Email: ${email}\nMessage: ${message}\n\nPlease log in to your dashboard to view more details.`
                );
            }

            res.status(201).json({ message: 'Contact request submitted', contact });
        } catch (err) {
            res.status(500).json({ message: 'Server error' });
        }
    };
}


module.exports = new ContactController();