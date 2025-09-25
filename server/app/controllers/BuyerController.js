const ContactSubmission = require('../models/ContactSubmission');
const User = require('../models/User');
const Property = require('../models/Property');


class BuyerController {

    // Get buyer dashboard
    async getBuyerDashboard(req, res) {
        try {
            // Get buyer profile info
            const buyer = await User.findById(req.user._id).select('name email profileImage role agentRequest');

            let profile = {
                name: buyer.name,
                email: buyer.email,
                role: buyer.role,
                agentRequest: buyer.agentRequest,
                profileImage: buyer.profileImage
                    ? buyer.profileImage
                    : buyer.name.charAt(0).toUpperCase()
            };

            // Get all requests made by this buyer (matched by email)
            const requests = await ContactSubmission.find({ email: buyer.email })
                .populate('property')
                .populate('agent', 'name email');

            // Get all properties bought by this buyer
            const boughtProperties = await Property.find({
                soldTo: buyer._id,
                status: 'sold'
            });

            res.json({ profile, requests, boughtProperties });
        } catch (err) {
            res.status(500).json({ message: 'Server error' });
        }
    };

    async requestAgentPromotion(req, res) {
        try {
            const user = await User.findById(req.user._id);
            if (!user) return res.status(404).json({ message: 'User not found' });
            if (user.role === 'agent') return res.status(400).json({ message: 'Already an agent' });
            if (user.agentRequest) return res.status(400).json({ message: 'Request already submitted' });

            user.agentRequest = true;
            await user.save();

            res.json({ message: 'Agent promotion request submitted' });
        } catch (err) {
            res.status(500).json({ message: 'Server error' });
        }
    };

    // Create a buy/rent request for a property
    async createPropertyRequest(req, res) {
        try {
            const { propertyId, type } = req.body;
            if (!propertyId || !['buy', 'rent'].includes(type)) {
                return res.status(400).json({ message: 'Invalid property or request type.' });
            }

            const property = await Property.findById(propertyId);
            if (!property || property.status !== 'available' || property.approvalStatus !== 'approved') {
                return res.status(404).json({ message: 'Property not available.' });
            }

            // Prevent duplicate requests for the same property by the same buyer unless previous was rejected
            const existing = await ContactSubmission.findOne({
                property: propertyId,
                email: req.user.email,
                status: { $in: ['pending', 'approved'] },
            });
            if (existing) {
                return res.status(400).json({ message: 'You have already requested this property. You can only book again if your previous request was rejected.' });
            }

            const request = await ContactSubmission.create({
                property: propertyId,
                agent: property.listedBy,
                buyer: req.user._id,
                name: req.user.name,
                email: req.user.email,
                type,
                status: 'pending',
                message: 'Booking request',
            });

            res.status(201).json({ message: 'Request sent successfully.', request });
        } catch (err) {
            console.error('Booking error in createPropertyRequest:', err);
            res.status(500).json({ message: 'Server error' });
        }
    };

    // Cancel a property request by ID
    async cancelRequest(req, res) {
        try {
            const requestId = req.params.id;
            const userId = req.user._id;

            // Find the request and ensure it belongs to the logged-in buyer
            const request = await ContactSubmission.findOne({ _id: requestId, email: req.user.email });

            if (!request) {
                return res.status(404).json({ message: 'Request not found or not authorized.' });
            }

            // Only allow canceling if status is 'pending'
            if (request.status !== 'pending') {
                return res.status(400).json({ message: 'Only pending requests can be cancelled.' });
            }

            await ContactSubmission.deleteOne({ _id: requestId });

            res.json({ message: 'Request cancelled successfully.' });
        } catch (err) {
            res.status(500).json({ message: 'Server error' });
        }
    };
}


module.exports = new BuyerController();