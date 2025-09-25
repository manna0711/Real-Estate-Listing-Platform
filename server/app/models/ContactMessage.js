const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const contactMessageSchema = new Schema({
    user: { type: Schema.Types.ObjectId, ref: 'User' }, // optional, for logged-in users
    name: { type: String, required: true },
    email: { type: String, required: true },
    subject: { type: String, required: true },
    message: { type: String, required: true },
    status: { type: String, enum: ['new', 'responded'], default: 'new' },
    adminResponse: { type: String, default: '' },
    respondedAt: { type: Date },
    createdAt: { type: Date, default: Date.now }
});

const ContactMessageModel = mongoose.model('ContactMessage', contactMessageSchema);

module.exports = ContactMessageModel;
