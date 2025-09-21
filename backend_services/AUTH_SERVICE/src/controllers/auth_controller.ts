import { Request, Response } from 'express';
import { db } from '../database/db';
import { users } from '../database/schema';

const authController = {
    createAccount: async (req: Request, res: Response) => {
        // Logic for creating an account
        try {
            
            const newUser = await db.insert(users).values({ 
                name: "New User",
                username: "newuser",
                email: "newuser@example.com",
                password: "securepassword",
            }).returning();
            console.log('New user created:', newUser);
            
            
            return res.status(200).send('Account created');


        } catch (error) {
            console.error('Error creating user:', error);
            return res.status(500).send('Internal Server Error');
        }
    },
    signIn: (req: Request, res: Response) => {
        // Logic for signing in
        return res.status(200).send('Sign in successful');
    },
    forgetPassword: (req: Request, res: Response) => {
        // Logic for forgetting a password
    },
    resetPassword: (req: Request, res: Response) => {
        // Logic for resetting a password
    },
};

export default authController;