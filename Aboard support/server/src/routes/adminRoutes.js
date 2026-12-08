const express = require('express');
const router = express.Router();
const {
  getStats,
  getUsers,
  updateUserStatus,
  toggleVerification,
  getReports,
  resolveReport,
  createReport,
  getCatalogs,
  createCatalogItem,
} = require('../controllers/adminController');
const { authenticate, requireRole } = require('../middleware/auth');

// Any authenticated user can submit a report
router.post('/report', authenticate, createReport);

// Public or general lookup catalogs
router.get('/catalogs', getCatalogs);

// Protected Admin-only routes
router.use(authenticate, requireRole('admin'));

router.get('/stats', getStats);
router.get('/users', getUsers);
router.put('/users/:id/status', updateUserStatus);
router.put('/users/:id/verify', toggleVerification);
router.get('/reports', getReports);
router.put('/reports/:id', resolveReport);
router.post('/catalogs', createCatalogItem);

module.exports = router;
