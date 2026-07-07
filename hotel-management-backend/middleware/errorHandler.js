// Catches all errors thrown in controllers/services and returns a clean JSON response.
// Without this, Express would return an HTML error page.

function errorHandler(err, req, res, next) {
    console.error(`  [Error] ${err.message}`);
    res.status(400).json({ error: err.message });
}

module.exports = errorHandler;
