// Agent dashboard controller

const Property = require('../models/Property');
const ContactSubmission = require('../models/ContactSubmission');
const User = require('../models/User');
const sendEmail = require('../utils/sendEmail');


class AgentController {

async getAgentDashboard (req, res)  {
    try {
        // Agent profile info
        const agent = await User.findById(req.user._id).select('name email profileImage role');

        let profile = {
            name: agent.name,
            email: agent.email,
            role: agent.role,
            profileImage: agent.profileImage
                ? agent.profileImage
                : agent.name.charAt(0).toUpperCase()
        };

        // Find all properties listed by this agent
        const properties = await Property.find({ listedBy: req.user._id });

        // Find all contact submissions for this agent's properties
        const contacts = await ContactSubmission.find({ agent: req.user._id })
            .populate('property')
            .populate('agent', 'name email');

        res.json({ profile, properties, contacts });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

async confirmProperty (req, res) {
    try {
        const { propertyId } = req.params;
        const { buyerId, status } = req.body; // status: 'sold' or 'rented'

        if (!['sold', 'rented'].includes(status)) {
            return res.status(400).json({ message: 'Invalid status' });
        }

        const property = await Property.findById(propertyId);
        if (!property) return res.status(404).json({ message: 'Property not found' });

        // Only the agent who listed the property can confirm
        if (property.listedBy.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Forbidden' });
        }

        property.status = status;
        property.soldTo = buyerId;
        await property.save();

        // Send confirmation email to buyer
        const buyer = await User.findById(buyerId);
        if (buyer) {
            await sendEmail(
                buyer.email,
                `Property ${status === 'sold' ? 'Purchase' : 'Rental'} Confirmation`,
                `Congratulations ${buyer.name},\n\nYour request for the property "${property.title}" has been confirmed as ${status}.\n\nThank you for using our platform!`
            );
        }

        res.json({ message: `Property marked as ${status} and buyer notified.`, property });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

async handleBuyerRequest (req, res) {
    try {
        const { id } = req.params;
        const { status, agentNote } = req.body; // status: 'approved' or 'rejected'

        if (!['approved', 'rejected'].includes(status)) {
            return res.status(400).json({ message: 'Invalid status' });
        }

        const request = await ContactSubmission.findById(id).populate('property');
        if (!request) return res.status(404).json({ message: 'Request not found' });

        // Only the agent assigned to this request can approve/reject
        if (request.agent.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Forbidden' });
        }

        request.status = status;
        request.agentNote = agentNote || '';
        await request.save();

        // Notify buyer by email
        await sendEmail(
            request.email,
            `Your request for "${request.property.title}" has been ${status}`,
            `Hello ${request.name},\n\nYour request for the property "${request.property.title}" has been ${status} by the agent.${agentNote ? '\n\nNote from agent: ' + agentNote : ''}\n\nThank you!`
        );

        res.json({ message: `Request ${status}`, request });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

async getAgentRequests (req, res) {
    try {
        // Find all contact submissions for this agent's properties
        const requests = await ContactSubmission.find({ agent: req.user._id })
            .populate({
                path: 'property',
                populate: { path: 'soldTo', select: 'name email' }
            })
            .populate('agent', 'name email')
            .populate('buyer', 'name email');
        res.json({ requests });
    } catch (err) {
        console.error('Agent Requests Error:', err);
        res.status(500).json({ message: 'Server error' });
    }
};
}
module.exports = new AgentController();