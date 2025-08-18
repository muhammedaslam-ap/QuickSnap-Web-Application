"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserController = void 0;
const constant_1 = require("../shared/constant");
const cookieHelper_1 = require("../utils/cookieHelper");
const customError_1 = require("../utils/customError");
class UserController {
    constructor(_userService, _jwtService) {
        this._userService = _userService;
        this._jwtService = _jwtService;
    }
    async registerUser(req, res) {
        try {
            let data = req.body;
            await this._userService.registerUser(data);
            res.status(constant_1.HTTP_STATUS.CREATED).json({
                success: true,
                message: constant_1.SUCCESS_MESSAGES.REGISTRATION_SUCCESS,
            });
        }
        catch (error) {
            if (error instanceof customError_1.CustomError) {
                res
                    .status(error.statusCode)
                    .json({ success: false, message: error.message });
                return;
            }
            console.log(error);
            res
                .status(constant_1.HTTP_STATUS.INTERNAL_SERVER_ERROR)
                .json({ success: false, message: constant_1.ERROR_MESSAGES.SERVER_ERROR });
        }
    }
    async loginUser(req, res) {
        try {
            const data = req.body;
            const user = await this._userService.loginUser(data);
            if (!user || !user._id || !user.email) {
                throw new Error("User data is missing or incomplete");
            }
            const accessToken = this._jwtService.generateAccessToken({
                id: user._id.toString(),
                email: user.email,
            });
            const refreshToken = this._jwtService.generateRefreshToken({
                id: user._id.toString(),
                email: user.email,
            });
            (0, cookieHelper_1.setAuthCookies)(res, accessToken, refreshToken);
            res.status(constant_1.HTTP_STATUS.OK).json({
                message: constant_1.SUCCESS_MESSAGES.LOGIN_SUCCESS,
                user: { id: user?._id, name: user?.name, email: user?.email },
                accessToken,
                refreshToken,
            });
        }
        catch (error) {
            if (error instanceof customError_1.CustomError) {
                res
                    .status(error.statusCode)
                    .json({ success: false, message: error.message });
                return;
            }
            console.log(error);
            res
                .status(constant_1.HTTP_STATUS.INTERNAL_SERVER_ERROR)
                .json({ success: false, message: constant_1.ERROR_MESSAGES.SERVER_ERROR });
        }
    }
    async logoutUser(req, res) {
        try {
            res.clearCookie("accessToken");
            res.clearCookie("refreshToken");
            req.user = undefined;
            res
                .status(constant_1.HTTP_STATUS.OK)
                .json({ message: constant_1.SUCCESS_MESSAGES.LOGOUT_SUCCESS });
        }
        catch (error) {
            if (error instanceof customError_1.CustomError) {
                res
                    .status(error.statusCode)
                    .json({ success: false, message: error.message });
                return;
            }
            console.log(error);
            res
                .status(constant_1.HTTP_STATUS.INTERNAL_SERVER_ERROR)
                .json({ success: false, message: constant_1.ERROR_MESSAGES.SERVER_ERROR });
        }
    }
}
exports.UserController = UserController;
