const router = require('express').Router();
const auth = require('../middleware/auth');
const { list, create, remove, summary } = require('../controllers/transactionController');

// All transaction routes require authentication
router.use(auth);

router.get('/summary', summary);  // GET /api/transactions/summary
router.get('/', list);            // GET /api/transactions
router.post('/', create);         // POST /api/transactions
router.delete('/:id', remove);    // DELETE /api/transactions/:id

module.exports = router;
