function requireJsonObject(req, res, next) {
    if (!req.is('application/json') || !req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
        return res.status(400).json({ error: 'Request body must be a JSON object' });
    }
    next();
}

function validateObjectId(parameterName) {
    return (req, res, next) => {
        const value = req.params[parameterName];
        if (!/^[a-fA-F0-9]{24}$/.test(value)) {
            return res.status(400).json({ error: `${parameterName} must be a valid MongoDB ObjectId` });
        }
        next();
    };
}

function errorHandler(error, req, res, next) {
    if (res.headersSent) {
        return next(error);
    }

    if (error.type === 'entity.parse.failed') {
        return res.status(400).json({ error: 'Request body contains invalid JSON' });
    }
    if (error.code === 11000) {
        return res.status(409).json({ error: 'A record with the same unique value already exists' });
    }
    if (error.name === 'ValidationError' || error.name === 'CastError') {
        return res.status(400).json({ error: error.message });
    }

    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
}

module.exports = { errorHandler, requireJsonObject, validateObjectId };