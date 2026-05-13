// routes/dashboardRoutes.js
import express from 'express';
import {
  getDashboardStats,
  getEmployeeGrowth,
  getDepartmentDistribution,
  getRecentActivities,
  getPositionDistribution
} from '../controllers/dashboardController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/stats', protect, getDashboardStats);
router.get('/employee-growth', protect, getEmployeeGrowth);
router.get('/department-distribution', protect, getDepartmentDistribution);
router.get('/recent-activities', protect, getRecentActivities);
router.get('/position-distribution', protect, getPositionDistribution);

export default router;