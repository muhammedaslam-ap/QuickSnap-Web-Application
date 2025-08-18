"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CodeRoutes = void 0;
const express_1 = require("express");
const codeInjection_1 = require("../di/codeInjection");
const authMiddleware_1 = require("../middleware/authMiddleware");
class CodeRoutes {
    constructor() {
        this.router = (0, express_1.Router)();
        this.initializeRoutes();
    }
    initializeRoutes() {
        this.router.post("/shorten", authMiddleware_1.authMiddleware, (req, res) => codeInjection_1.injectedCodeController.addUrl(req, res));
        this.router.get("/urlDatas", authMiddleware_1.authMiddleware, (req, res) => codeInjection_1.injectedCodeController.getUrl(req, res));
        this.router.get("/api/urls/:shortCode", authMiddleware_1.authMiddleware, (req, res) => codeInjection_1.injectedCodeController.getUrlDetails(req, res));
        this.router.get("/:shortCode", (req, res) => codeInjection_1.injectedCodeController.redirectUrl(req, res));
    }
}
exports.CodeRoutes = CodeRoutes;
exports.default = new CodeRoutes().router;
