"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getEdt = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const getEdt = async (req, res) => {
    res.status(200).json("test");
};
exports.getEdt = getEdt;
