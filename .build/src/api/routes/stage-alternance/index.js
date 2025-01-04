"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const alternance_controller_1 = require("@/api/controller/stage-alternance/alternance.controller");
const jobOffer_service_1 = __importDefault(require("@/api/services/stag-alternance/jobOffer.service"));
const express_1 = require("express");
const router = (0, express_1.Router)();
const alternanceController = new alternance_controller_1.AlternanceController(jobOffer_service_1.default);
router.get("/", alternanceController.getAll);
exports.default = router;
