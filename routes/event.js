const { Router } = require('express');
const { check } = require('express-validator');

const { validateJWT } = require('../middlewares/validate-jwt.middleware');
const { getEvents, createEvent, updateEvent, deleteEvent } = require('../controllers/event.controller');
const { validateFields } = require('../middlewares/validate-fields.middleware');
const { customIsDate } = require('../helpers/customIsDate');
const router = Router();

router.use(validateJWT);

router.get('/', getEvents);

router.post(
  '/',
  [
    check('title', 'El titulo es Obligatorio').not().isEmpty(),
    check('start', 'La fecha de inicio es obligatoria').custom(customIsDate),
    check('end', 'La fecha de fin es obligatoria').custom(customIsDate),
    validateFields
  ],
  createEvent);

router.patch(
  '/:id',
  [
    check('title', 'El titulo es Obligatorio').not().isEmpty(),
    check('start', 'La fecha de inicio es obligatoria').custom(customIsDate),
    check('end', 'La fecha de fin es obligatoria').custom(customIsDate),
    validateFields
  ],
  updateEvent
);

router.delete('/:id', deleteEvent);

module.exports = router;