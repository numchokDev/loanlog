const express = require('express');
const router = express.Router();
const debtorController = require('../controllers/debtorController');
const loanController = require('../controllers/loanController');
const paymentController = require('../controllers/paymentController');

// Debtor routes
router.get('/debtors/:id', debtorController.getDebtorById);
router.get('/debtors', debtorController.getAllDebtors);
router.post('/debtors', debtorController.createDebtor);

// Loan routes
router.get('/loans/debtor/:id', loanController.getLoansByDebtorId);
router.get('/loans', loanController.getAllLoans);
router.post('/loans', loanController.createLoan);

// Payment routes
router.post('/payments', paymentController.createPayment);

module.exports = router;
