"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const keys_client_1 = require("../../prisma/generated/keys-client");
let prismaKey;
if (process.env.NODE_ENV === "production") {
    prismaKey = new keys_client_1.PrismaClient();
}
else {
    if (!global.prismaKey) {
        global.prismaKey = new keys_client_1.PrismaClient();
    }
    prismaKey = global.prismaKey;
}
exports.default = prismaKey;
