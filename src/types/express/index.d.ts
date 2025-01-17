declare namespace Express {
    interface Request {
        user?: {
            id_user: string;
            email?: string;
            // autres propriétés si nécessaire
        }
    }
}