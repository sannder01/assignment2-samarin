const HttpError = require('../utils/httpError');

function validate(getErrors, options) {
  return (req, res, next) => {
    const { body } = req;
    if (body === null || typeof body !== 'object' || Array.isArray(body)) {
      throw new HttpError(400, 'Request body must be a JSON object');
    }

    const errors = getErrors(body, options);
    if (errors.length > 0) {
      throw new HttpError(400, 'Validation failed', errors);
    }
    next();
  };
}

module.exports = validate;
