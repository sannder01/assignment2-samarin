const HttpError = require('../utils/httpError');

function methodNotAllowed(...allowedMethods) {
  return (req, res) => {
    res.set('Allow', allowedMethods.join(', '));
    throw new HttpError(405, `Method ${req.method} not allowed on ${req.baseUrl}${req.path}`);
  };
}

module.exports = methodNotAllowed;
