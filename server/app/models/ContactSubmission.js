const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const contactSubmissionSchema = new Schema({

    property: { 
        type: Schema.Types.ObjectId, 
        ref: 'Property', 
        required: true 
    },
    agent: { 
        type: Schema.Types.ObjectId, 
        ref: 'User', 
        required: true 
    },
    buyer: { 
        type: Schema.Types.ObjectId, 
        ref: 'User', 
        required: false 
    },
    name: { 
        type: String, 
        required: true 
    },
    email: { 
        type: String, 
        required: true 
    },
    message: { 
        type: String, 
        required: true 
    },
    status: { 
        type: String, 
        enum: ['pending', 'approved', 'rejected'], 
        default: 'pending' 
    },
    agentNote: { 
        type: String, 
        default: '' 
    },
    createdAt: { 
        type: Date, 
        default: Date.now 
    }
});

const ContactSubmissionModel = mongoose.model('ContactSubmission', contactSubmissionSchema);

module.exports = ContactSubmissionModel;