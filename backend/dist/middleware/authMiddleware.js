"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authMiddleware = void 0;
const constant_1 = require("../shared/constant");
const jwtService_1 = require("../service/jwtService");
const tokenService = new jwtService_1.JwtService();
const authMiddleware = (req, res, next) => {
    try {
        const token = req.cookies?.accessToken;
        if (!token || token === "undefined" || token === "null") {
            res.status(constant_1.HTTP_STATUS.UNAUTHORIZED).json({
                success: false,
                message: constant_1.ERROR_MESSAGES.UNAUTHORIZED_ACCESS,
            });
            return;
        }
        const payload = tokenService.verifyAccessToken(token);
        if (!payload || !payload.userId || !payload.email) {
            res.status(constant_1.HTTP_STATUS.UNAUTHORIZED).json({
                success: false,
                message: constant_1.ERROR_MESSAGES.INVALID_TOKEN,
            });
            return;
        }
        req.user = { userId: payload.userId, email: payload.email };
        next();
    }
    catch (error) {
        if (error instanceof Error && error.name === "TokenExpiredError") {
            res.status(constant_1.HTTP_STATUS.UNAUTHORIZED).json({
                success: false,
                message: constant_1.ERROR_MESSAGES.TOKEN_EXPIRED,
            });
            return;
        }
        console.error("Authentication error:", error);
        res.status(constant_1.HTTP_STATUS.UNAUTHORIZED).json({
            success: false,
            message: constant_1.ERROR_MESSAGES.INVALID_TOKEN,
        });
    }
};
exports.authMiddleware = authMiddleware;
