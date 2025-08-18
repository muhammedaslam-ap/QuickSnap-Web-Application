"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RefreshController = void 0;
const constant_1 = require("../shared/constant");
const cookieHelper_1 = require("../utils/cookieHelper");
const customError_1 = require("../utils/customError");
class RefreshController {
    constructor(_jwtService) {
        this._jwtService = _jwtService;
    }
    async refreshToken(req, res) {
        try {
            const refreshToken = req.cookies?.refreshToken;
            if (!refreshToken ||
                refreshToken === "undefined" ||
                refreshToken === "null") {
                throw new customError_1.CustomError(constant_1.ERROR_MESSAGES.REFRESH_TOKEN_REQUIRED, constant_1.HTTP_STATUS.UNAUTHORIZED);
            }
            const payload = this._jwtService.verifyRefreshtoken(refreshToken);
            if (!payload || !payload.userId || !payload.email) {
                throw new customError_1.CustomError(constant_1.ERROR_MESSAGES.INVALID_REFRESH_TOKEN, constant_1.HTTP_STATUS.UNAUTHORIZED);
            }
            const newAccessToken = this._jwtService.generateAccessToken({
                id: payload.userId,
                email: payload.email,
            });
            (0, cookieHelper_1.setAuthCookies)(res, newAccessToken, refreshToken);
            res.status(constant_1.HTTP_STATUS.OK).json({
                success: true,
                message: constant_1.SUCCESS_MESSAGES.TOKEN_REFRESHED,
                accessToken: newAccessToken,
            });
        }
        catch (error) {
            if (error instanceof customError_1.CustomError) {
                res
                    .status(error.statusCode)
                    .json({ success: false, message: error.message });
                return;
            }
            console.error("Refresh token error:", error);
            res.status(constant_1.HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
                success: false,
                message: constant_1.ERROR_MESSAGES.SERVER_ERROR,
            });
        }
    }
}
exports.RefreshController = RefreshController;
