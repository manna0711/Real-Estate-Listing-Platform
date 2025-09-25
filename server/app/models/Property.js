const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const propertySchema = new Schema({

    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    listingType: {
        type: String,
        enum: ['sale', 'rent'],
        required: true
    },
    location: {
        type: String,
        required: true
    },
    type: {
        type: String,
        enum: ['flat', 'house', 'villa', 'plot'],
        required: true
    },
    bhk: {
        type: Number,
        required: true
    },
    images: [{
        type: String
    }],
    listedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    status: {
        type: String,
        enum: ['available', 'sold', 'rented'],
        default: 'available'
    },
    soldTo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        default: null
    },
    approvalStatus: {
        type: String,
        enum: ['pending', 'approved', 'rejected'],
        default: 'pending'
    },
    rejectionReason: {
        type: String,
        default: ''
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const PropertyModel = mongoose.model('Property', propertySchema);

module.exports = PropertyModel;