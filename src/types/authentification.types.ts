import { Request } from 'express';

// Type pour l'utilisateur authentifié
export interface AuthUser {
    id_user: string;
    email?: string;
    // Ajoutez d'autres propriétés si nécessaire
}

// Type pour étendre la Request d'Express
export type AuthenticatedRequest = Request & {
    user: AuthUser;  // Notez que ce n'est plus optionnel
}

// Type Guard pour vérifier si une request est authentifiée
export function isAuthenticated(req: Request): req is AuthenticatedRequest {
    return req.user !== undefined && 'id_user' in req.user;
}