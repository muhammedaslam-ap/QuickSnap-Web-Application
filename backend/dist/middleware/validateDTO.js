"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateDTO = void 0;
const zod_1 = require("zod");
const constant_1 = require("../shared/constant");
const customError_1 = require("../utils/customError");
const validateDTO = (schema) => {
    return async (req, res, next) => {
        try {
            await schema.parseAsync(req.body);
            next();
        }
        catch (error) {
            if (error instanceof zod_1.ZodError) {
                const errorMessage = error.errors.map((err) => err.message).join(", ");
                throw new customError_1.CustomError(errorMessage, constant_1.HTTP_STATUS.BAD_REQUEST);
            }
            next(error);
        }
    };
};
exports.validateDTO = validateDTO;
