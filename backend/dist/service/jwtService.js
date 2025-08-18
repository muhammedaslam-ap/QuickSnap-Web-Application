"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.JwtService = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
class JwtService {
    constructor() {
        this._accessSecret = "secret";
        this._accessExpiresIn = process.env.JWT_ACCESS_EXPIRES || "3h";
        this._refreshExpiresIn = process.env.JWT_REFRESH_EXPIRES || "24h";
    }
    generateAccessToken(payload) {
        return jsonwebtoken_1.default.sign({ userId: payload.id, email: payload.email }, this._accessSecret, {
            expiresIn: this._accessExpiresIn,
        });
    }
    generateRefreshToken(payload) {
        return jsonwebtoken_1.default.sign({ userId: payload.id, email: payload.email }, this._accessSecret, {
            expiresIn: this._refreshExpiresIn,
        });
    }
    verifyAccessToken(token) {
        try {
            return jsonwebtoken_1.default.verify(token, this._accessSecret);
        }
        catch (error) {
            console.error("Access token verification failed:", error);
            return null;
        }
    }
    verifyRefreshtoken(token) {
        try {
            return jsonwebtoken_1.default.verify(token, this._accessSecret);
        }
        catch (error) {
            console.error("Refresh token verification failed:", error);
            return null;
        }
    }
    decodeAccessToken(token) {
        try {
            console.log("token inside the decode token in the token service", token);
            return jsonwebtoken_1.default.decode(token);
        }
        catch (error) {
            console.error("Refresh token verification failed:", error);
            return null;
        }
    }
}
exports.JwtService = JwtService;
