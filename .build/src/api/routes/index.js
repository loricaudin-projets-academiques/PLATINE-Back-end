"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const route_1 = __importDefault(require("./Edt/route"));
const index_1 = __importDefault(require("./stage-alternance/index"));
const authorization_middleware_1 = require("@/api/middlewares/authorization.middleware");
const router = express_1.default.Router();
router.use(authorization_middleware_1.authorizationMiddleware);
router.get("/", async (req, res) => {
    res.status(200).json({ message: "Platine api works !" });
});
router.use("edt", route_1.default);
router.use("stag-alt", index_1.default);
exports.default = router;
