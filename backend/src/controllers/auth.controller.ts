import { Request, Response } from "express";
import { registerUser, loginUser } from "../services/auth.service";

export const register = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        const user = await registerUser(email, password);

        res.json({ message: "User registered", userId: user._id });

    } catch (error) {
        res.status(500).json({ message: "Registration failed" });
    }
};

export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        const token = await loginUser(email, password);

        res.json({ accessToken: token });

    } catch (error) {
        res.status(401).json({ message: "Login failed" });
    }
};