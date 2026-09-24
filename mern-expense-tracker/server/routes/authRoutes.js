const router = require('express').Router();
const auth = require('../middleware/auth');
const { signup, login, me } = require('../controllers/authController');

router.post('/signup', signup);
router.post('/login', login);
router.get('/me', auth, me);  // Protected – requires a valid JWT

module.exports = router;
