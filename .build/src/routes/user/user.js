"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const secretToken = process.env.PLATINE_API_KEY;
const router = (0, express_1.Router)();
router.get("/", async (req, res) => {
    const clientToken = req.headers['authorization'];
    if (clientToken !== `Bearer ${secretToken}`) {
        res.status(400).json("Token invalide");
        return;
    }
    res.status(200).json({ message: "Hello World !" });
});
exports.default = router;
