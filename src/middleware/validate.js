const { VALID_STATUSES } = require('../store');

function validateCreate(req, res, next) {
  const { title, status } = req.body;

  if (!title || typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({
      success: false,
      message: 'Validation error: "title" is required and must be a non-empty string.',
    });
  }

  if (status && !VALID_STATUSES.includes(status)) {
    return res.status(400).json({
      success: false,
      message: `Validation error: "status" must be one of: ${VALID_STATUSES.join(', ')}.`,
    });
  }

  next();
}

function validateUpdate(req, res, next) {
  const { title, description, status } = req.body;
  const hasField = title !== undefined || description !== undefined || status !== undefined;

  if (!hasField) {
    return res.status(400).json({
      success: false,
      message: 'Validation error: Provide at least one of "title", "description", or "status".',
    });
  }

  if (title !== undefined && (typeof title !== 'string' || title.trim() === '')) {
    return res.status(400).json({
      success: false,
      message: 'Validation error: "title" must be a non-empty string.',
    });
  }

  if (status !== undefined && !VALID_STATUSES.includes(status)) {
    return res.status(400).json({
      success: false,
      message: `Validation error: "status" must be one of: ${VALID_STATUSES.join(', ')}.`,
    });
  }

  next();
}

function validateStatus(req, res, next) {
  const { status } = req.body;

  if (!status) {
    return res.status(400).json({
      success: false,
      message: 'Validation error: "status" is required.',
    });
  }

  if (!VALID_STATUSES.includes(status)) {
    return res.status(400).json({
      success: false,
      message: `Validation error: "status" must be one of: ${VALID_STATUSES.join(', ')}.`,
    });
  }

  next();
}

module.exports = { validateCreate, validateUpdate, validateStatus };
