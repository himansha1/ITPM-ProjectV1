import User from "../models/users.js";
import bcrypt from "bcrypt";

// ================= SuperAdmin Registration =================
export async function registerSuperAdmin(req,res){
    try {
        const data = req.body;

        data.password = bcrypt.hashSync(data.password,10);
        data.role = "superadmin"; // force role to superadmin

        const newUser = new User(data);
        await newUser.save();

        res.json({ message: "SuperAdmin registered successfully" });

    } catch(error){
        res.status(500).json({ error: error.message });
    }
}

// ================= SuperAdmin creates Consultant or Coach =================
export async function createStaff(req,res){
    try {
        const data = req.body;

        if(!["consultant","coach"].includes(data.role)){
            return res.status(400).json({ message: "Invalid role" });
        }

        data.password = bcrypt.hashSync(data.password,10);

        const newUser = new User(data);
        await newUser.save();

        res.json({ message: `${data.role} created successfully` });

    } catch(error){
        res.status(500).json({ error: error.message });
    }
}


export async function getAllUsers(req, res) {
    try {
        // Fetch all users except their passwords
        const users = await User.find({}, "-password"); // exclude password field
        res.json({ users });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}