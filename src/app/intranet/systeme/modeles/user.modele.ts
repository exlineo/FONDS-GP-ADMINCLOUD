export interface UserModelI {
    _id: number;
    type: string;
    nom: string;
    prenom:string;
    email: string;
    pass: string;
    created?: number;
    updated?: number;
}

// Type alias for backward compatibility
export type UserModel = UserModelI;
