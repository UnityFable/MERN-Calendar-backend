const { Router } = require('express');
const { check } = require('express-validator');
const router = Router();

const { createUser, login, renewToken } = require('../controllers/auth.controller');
const { validateFields } = require('../middlewares/validate-fields.middleware');
const { validateJWT } = require('../middlewares/validate-jwt.middleware');

router.post(
  '/new',
  [
    check('name', 'El nombre es obligatorio').not().isEmpty(),
    check('email', 'El email es obligatorio').isEmail(),
    check('password', 'La contraseña debe tener minimo 6 caracteres').isLength({ min: 6 }),
    validateFields
  ],
  createUser,
);

router.post(
  '/',
  [
    check('email', 'El email es obligatorio').isEmail(),
    check('password', 'La contraseña debe tener minimo 6 caracteres').isLength({ min: 6 }),
    validateFields
  ],
  login,
);

router.get('/renew', [validateJWT], renewToken);

module.exports = router;