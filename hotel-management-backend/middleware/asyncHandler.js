// Wraps controller methods so thrown errors are forwarded to the error handler.
// Without this, you'd need try/catch in every controller method.

function asyncHandler(fn) {
    return (req, res, next) => {
        try {
            fn(req, res, next);
        } catch (err) {
            next(err);
        }
    };
}

module.exports = asyncHandler;
