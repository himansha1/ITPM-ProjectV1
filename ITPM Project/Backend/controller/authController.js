import User from "../models/users.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// ================= Student Registration =================
export async function registerStudent(req,res){
    try {
        const data = req.body;

        data.password = bcrypt.hashSync(data.password,10);
        data.role = "student"; // force role to student

        const newUser = new User(data);
        await newUser.save();

        res.json({ message: "Student registered successfully" });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

// ================= Login (All Users) =================
export async function loginUser(req,res){
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if(!user){
            return res.status(401).json({ message: "Invalid email" });
        }

        const isMatch = bcrypt.compareSync(password,user.password);
        if(!isMatch){
            return res.status(401).json({ message: "Invalid password" });
        }

        const token = jwt.sign({
            id: user._id,
            role: user.role,
            email: user.email
        }, "sliit2025#", { expiresIn: "1d" });

        res.json({
            message: "Login successful",
            token,
            role: user.role
        });

    } catch(error){
        res.status(500).json({ error: error.message });
    }
}
