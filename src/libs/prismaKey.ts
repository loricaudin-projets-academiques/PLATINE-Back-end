import { PrismaClient as KeysDB } from '../../prisma/generated/keys-client'

let prismaKey: KeysDB;

if (process.env.NODE_ENV === "production") {
    prismaKey = new KeysDB();
} else {
    if (!(global as any).prismaKey) {
        (global as any).prismaKey = new KeysDB();
    }
    prismaKey = (global as any).prismaKey;
}

export default prismaKey;