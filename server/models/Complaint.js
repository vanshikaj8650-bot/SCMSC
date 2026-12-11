
// import mongoose from 'mongoose';

// const complaintSchema = new mongoose.Schema({
//     user: {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: 'User',
//         required: true
//     },
//     city: {
//         type: String,
//         required: true,
//         trim: true
//     },
//     state: {
//         type: String,
//         required: true,
//         trim: true
//     },
//     address: {
//         type: String,
//         required: true,
//         trim: true
//     },
//     description: {
//         type: String,
//         required: true,
//         trim: true
//     },
//     imageUrl: {
//         type: String
//     },
//     status: {
//         type: String,
//         enum: ['Pending', 'In Progress', 'Resolved'],
//         default: 'Pending'
//     },
//     createdAt: {
//         type: Date,
//         default: Date.now
//     }
// });

// const Complaint = mongoose.model('Complaint', complaintSchema);
// export default Complaint;





import mongoose from 'mongoose';

const complaintSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    city: {
        type: String,
        required: true,
        trim: true
    },
    state: {
        type: String,
        required: true,
        trim: true
    },
    address: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true,
        trim: true
    },

    // AI-generated complaint analysis
    aiCategory: {
        type: String,
        default: 'Not analyzed'
    },
    aiDepartment: {
        type: String,
        default: 'Not assigned'
    },
    aiPriority: {
        type: String,
        enum: ['Low', 'Medium', 'High'],
        default: 'Medium'
    },
    aiSummary: {
        type: String,
        default: ''
    },

    imageUrl: {
        type: String
    },
    status: {
        type: String,
        enum: ['Pending', 'In Progress', 'Resolved'],
        default: 'Pending'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const Complaint = mongoose.model('Complaint', complaintSchema);

export default Complaint;

