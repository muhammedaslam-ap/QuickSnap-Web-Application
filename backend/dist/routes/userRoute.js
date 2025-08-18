"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Routes = void 0;
const express_1 = require("express");
const userInjection_1 = require("../di/userInjection");
const validateDTO_1 = require("../middleware/validateDTO");
const registerValidation_1 = require("../validation/registerValidation");
const jwtService_1 = require("../service/jwtService");
const refreshController_1 = require("../controller/refreshController");
const jwtService = new jwtService_1.JwtService();
const refreshController = new refreshController_1.RefreshController(jwtService);
class Routes {
    constructor() {
        this.router = (0, express_1.Router)();
        this.router = (0, express_1.Router)();
        this.initializeRoutes();
    }
    initializeRoutes() {
        this.router.post("/register/user", (0, validateDTO_1.validateDTO)(registerValidation_1.RegisterSchema), (req, res) => userInjection_1.injectedUserController.registerUser(req, res));
        this.router.post("/login", (req, res) => userInjection_1.injectedUserController.loginUser(req, res));
        this.router.post("/logout", (req, res) => userInjection_1.injectedUserController.logoutUser(req, res));
        this.router.post("/refresh", (req, res) => refreshController.refreshToken(req, res));
    }
}
exports.Routes = Routes;
exports.default = new Routes().router;
