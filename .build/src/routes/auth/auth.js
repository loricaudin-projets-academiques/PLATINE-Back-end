"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const secretToken = process.env.PLATINE_API_KEY;
const router = (0, express_1.Router)();
router.get("/initConnection", async (req, res) => {
});
exports.default = router;
