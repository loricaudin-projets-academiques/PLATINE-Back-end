"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const edtController_1 = require("../../controller/Edt/edtController");
const router = express_1.default.Router();
router.get("/test", edtController_1.getEdt);
exports.default = router;
