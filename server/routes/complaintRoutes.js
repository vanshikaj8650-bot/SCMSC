
import express from 'express';
const router = express.Router();

import {
    protectRoute,
    adminOnly
} from '../middleware/auth.js';

import {
    createComplaint,
    getAllComplaints,
    updateComplaintStatus,
    getMyComplaints,
    deleteMyComplaint
} from '../controllers/complaintController.js';

// USER ROUTES

// Submit a complaint
router.post('/', protectRoute, createComplaint);

// View logged-in user's complaints
router.get('/my', protectRoute, getMyComplaints);

// Delete own complaint
router.delete('/:id', protectRoute, deleteMyComplaint);


// ADMIN ROUTES

// View all complaints
router.get('/', protectRoute, adminOnly, getAllComplaints);

// Update complaint status
router.put('/:id', protectRoute, adminOnly, updateComplaintStatus);

export default router;
