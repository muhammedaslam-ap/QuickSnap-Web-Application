"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CodeController = void 0;
const constant_1 = require("../shared/constant");
const customError_1 = require("../utils/customError");
class CodeController {
    constructor(_codeService) {
        this._codeService = _codeService;
    }
    async addUrl(req, res) {
        try {
            const { originalUrl, customAlias } = req.body;
            const user = req.user;
            const userId = user?.userId;
            if (!originalUrl) {
                throw new customError_1.CustomError(constant_1.ERROR_MESSAGES.ORIGINAL_URL_REQUIRED, constant_1.HTTP_STATUS.BAD_REQUEST);
            }
            if (!userId) {
                throw new customError_1.CustomError(constant_1.ERROR_MESSAGES.EMAIL_NOT_FOUND, constant_1.HTTP_STATUS.UNAUTHORIZED);
            }
            const data = {
                longUrl: originalUrl,
                shortCode: customAlias || this.generateShortCode(),
                userId,
            };
            const urlData = await this._codeService.addURL(data);
            const responseData = {
                id: urlData._id.toString(),
                originalUrl: urlData.longUrl,
                shortUrl: `${process.env.BASE_URL}/${urlData.shortCode}`,
                shortCode: urlData.shortCode,
                clicks: urlData.clicks || 0,
                createdAt: urlData.createdAt.toISOString().split("T")[0],
            };
            res.status(constant_1.HTTP_STATUS.CREATED).json({
                success: true,
                message: constant_1.SUCCESS_MESSAGES.CREATED,
                ...responseData,
            });
        }
        catch (error) {
            if (error instanceof customError_1.CustomError) {
                res
                    .status(error.statusCode)
                    .json({ success: false, message: error.message });
                return;
            }
            if (error.code === 11000 && error.keyPattern?.shortCode) {
                res.status(constant_1.HTTP_STATUS.BAD_REQUEST).json({
                    success: false,
                    message: "Custom alias already exists",
                });
                return;
            }
            console.error("Add URL error:", error);
            res
                .status(constant_1.HTTP_STATUS.INTERNAL_SERVER_ERROR)
                .json({ success: false, message: constant_1.ERROR_MESSAGES.SERVER_ERROR });
        }
    }
    async getUrl(req, res) {
        try {
            const user = req.user;
            const userId = user?.userId;
            if (!userId) {
                throw new customError_1.CustomError(constant_1.ERROR_MESSAGES.EMAIL_NOT_FOUND, constant_1.HTTP_STATUS.UNAUTHORIZED);
            }
            const page = parseInt(req.query.page) || 1;
            const limit = parseInt(req.query.limit) || 5;
            const search = req.query.search || "";
            if (page < 1 || limit < 1) {
                throw new customError_1.CustomError("Page and limit must be positive integers", constant_1.HTTP_STATUS.BAD_REQUEST);
            }
            const { urls, total } = await this._codeService.getUrl(userId, page, limit, search);
            const urlDatas = urls.map((url) => ({
                _id: url._id.toString(),
                longUrl: url.longUrl,
                shortCode: url.shortCode,
                clicks: url.clicks || 0,
                createdAt: url.createdAt,
            }));
            res.status(constant_1.HTTP_STATUS.OK).json({
                success: true,
                message: constant_1.SUCCESS_MESSAGES.DATA_RETRIEVED_SUCCESS,
                urlDatas,
                total,
                page,
                totalPages: Math.ceil(total / limit),
            });
        }
        catch (error) {
            if (error instanceof customError_1.CustomError) {
                res
                    .status(error.statusCode)
                    .json({ success: false, message: error.message });
                return;
            }
            console.error("Get URLs error:", error);
            res
                .status(constant_1.HTTP_STATUS.INTERNAL_SERVER_ERROR)
                .json({ success: false, message: constant_1.ERROR_MESSAGES.SERVER_ERROR });
        }
    }
    async redirectUrl(req, res) {
        try {
            const { shortCode } = req.params;
            if (!shortCode) {
                throw new customError_1.CustomError(constant_1.ERROR_MESSAGES.INVALID_SHORT_CODE, constant_1.HTTP_STATUS.BAD_REQUEST);
            }
            const url = await this._codeService.findUrlByShortCode(shortCode);
            if (!url) {
                throw new customError_1.CustomError(constant_1.ERROR_MESSAGES.URL_NOT_FOUND, constant_1.HTTP_STATUS.NOT_FOUND);
            }
            try {
                new URL(url.longUrl);
            }
            catch {
                throw new customError_1.CustomError(constant_1.ERROR_MESSAGES.INVALID_URL, constant_1.HTTP_STATUS.BAD_REQUEST);
            }
            await this._codeService.incrementClicks(url._id.toString());
            res.redirect(302, url.longUrl);
        }
        catch (error) {
            if (error instanceof customError_1.CustomError) {
                res
                    .status(error.statusCode)
                    .json({ success: false, message: error.message });
                return;
            }
            console.error("Redirect URL error:", error);
            res.status(constant_1.HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
                success: false,
                message: constant_1.ERROR_MESSAGES.SERVER_ERROR,
            });
        }
    }
    async getUrlDetails(req, res) {
        try {
            const { shortCode } = req.params;
            const user = req.user;
            const userId = user?.userId;
            if (!userId) {
                throw new customError_1.CustomError(constant_1.ERROR_MESSAGES.EMAIL_NOT_FOUND, constant_1.HTTP_STATUS.UNAUTHORIZED);
            }
            const url = await this._codeService.findUrlByShortCode(shortCode);
            if (!url || url.userId !== userId) {
                throw new customError_1.CustomError(constant_1.ERROR_MESSAGES.URL_NOT_FOUND, constant_1.HTTP_STATUS.NOT_FOUND);
            }
            const responseData = {
                id: url._id.toString(),
                originalUrl: url.longUrl,
                shortUrl: `${process.env.BASE_URL}/${url.shortCode}`,
                shortCode: url.shortCode,
                clicks: url.clicks || 0,
                createdAt: url.createdAt.toISOString().split("T")[0],
            };
            res.status(constant_1.HTTP_STATUS.OK).json({
                success: true,
                message: constant_1.SUCCESS_MESSAGES.DATA_RETRIEVED_SUCCESS,
                ...responseData,
            });
        }
        catch (error) {
            if (error instanceof customError_1.CustomError) {
                res
                    .status(error.statusCode)
                    .json({ success: false, message: error.message });
                return;
            }
            console.error("Get URL details error:", error);
            res.status(constant_1.HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
                success: false,
                message: constant_1.ERROR_MESSAGES.SERVER_ERROR,
            });
        }
    }
    generateShortCode() {
        return Math.random().toString(36).substring(2, 8);
    }
}
exports.CodeController = CodeController;
