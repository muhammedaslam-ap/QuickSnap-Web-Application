"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.injectedCodeController = void 0;
const codeController_1 = require("../controller/codeController");
const codeRepository_1 = require("../repository/codeRepository");
const codeService_1 = require("../service/codeService");
const codeRepository = new codeRepository_1.CodeRepository();
const codeService = new codeService_1.CodeService(codeRepository);
exports.injectedCodeController = new codeController_1.CodeController(codeService);
