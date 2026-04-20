import { user } from "../models/user.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { sendInviteEmail, sendSigninSuccessEmail } from "../config/nodemailer.js";

const signToken = (payload) => {
    const secret = process.env.JWT_SECRET || "dev_jwt_secret_change_me";
    return jwt.sign(payload, secret, { expiresIn: "7d" });
};

export const userRegister = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: "Name, email and password are required" });
        }

        const existingUser = await user.findOne({ email: email.toLowerCase().trim() });
        if (existingUser) {
            return res.status(409).json({ message: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = await user.create({
            name: name.trim(),
            email: email.toLowerCase().trim(),
            password: hashedPassword,
        });

        const token = signToken({ id: newUser._id, email: newUser.email });
        return res.status(201).json({
            message: "Signup successful",
            token,
            user: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email,
            },
        });
    } catch (error) {
        return res.status(500).json({ message: "Signup failed", error: error.message });
    }
};

export const userLogin = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }

        const registeredUser = await user.findOne({ email: email.toLowerCase().trim() });
        if (!registeredUser) {
            return res.status(404).json({ message: "User not found" });
        }

        const isPasswordValid = await bcrypt.compare(password, registeredUser.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: "Invalid password" });
        }

        try {
            await sendSigninSuccessEmail({
                to: registeredUser.email,
                name: registeredUser.name,
            });
        } catch (mailError) {
            // Do not block login if mail provider fails.
            console.error("Signin email failed:", mailError.message);
        }

        const token = signToken({ id: registeredUser._id, email: registeredUser.email });
        return res.status(200).json({
            message: "Signin successful",
            token,
            user: {
                id: registeredUser._id,
                name: registeredUser.name,
                email: registeredUser.email,
            },
        });
    } catch (error) {
        return res.status(500).json({ message: "Signin failed", error: error.message });
    }
};

export const sendInvite = async (req, res) => {
    try {
        const { to, roomCode, message, fromName } = req.body;

        if (!to || !roomCode) {
            return res.status(400).json({ message: "Recipient email and room code are required" });
        }

        await sendInviteEmail({
            to: to.toLowerCase().trim(),
            fromName: fromName?.trim() || "Your friend",
            roomCode: roomCode.trim(),
            message: message?.trim(),
        });

        return res.status(200).json({ message: "Invite email sent successfully" });
    } catch (error) {
        return res.status(500).json({ message: "Failed to send invite email", error: error.message });
    }
};