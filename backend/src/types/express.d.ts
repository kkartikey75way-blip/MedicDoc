declare namespace Express {
    export interface Request {
        user?: {
            id: string;
            // Add other user properties here as needed
        };
    }
}
