"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authorizationMiddleware = authorizationMiddleware;
const error_message_1 = require("../../constants/error-message");
function authorizationMiddleware(req, res, next) {
    const secretToken = process.env.PLATINE_API_KEY;
    const clientToken = req.headers["authorization"];
    if (!clientToken) {
        res.status(403).json({
            error: error_message_1.ERROR_MESSAGES.AUTH.MISSING_TOKEN
        });
        return;
    }
    if (clientToken !== `Bearer ${secretToken}`) {
        res.status(403).json({
            error: error_message_1.ERROR_MESSAGES.AUTH.INVALID_TOKEN
        });
        return;
    }
    next();
}
