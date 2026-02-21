import mongoose from "mongoose";

const userSchema = new mongoose.Schema({

    email: {
        type: String,
        required: true,
        unique: true
    },

    password: {
        type: String,
        required: true
    },

    role: {
        type: String,
        enum: ["student", "superadmin", "consultant", "coach"],
        required: true
    },

    firstName: {
        type: String,
        required: true
    },

    lastName: {
        type: String,
        required: true
    },

    phone: {
        type: String,
        required: true
    },

    // ================= STUDENT =================
    university: {
        type: String,
        required: function () {
            return this.role === "student";
        }
    },

    degree: {
        type: String,
        required: function () {
            return this.role === "student";
        }
    },

    year: {
        type: Number,
        required: function () {
            return this.role === "student";
        }
    },

    // ================= CONSULTANT =================
    specialization: {
        type: String,
        required: function () {
            return this.role === "consultant";
        }
    },

    experience: {
        type: Number,
        required: function () {
            return this.role === "consultant";
        }
    },

    // ================= COACH =================
    certifications: {
        type: String,
        required: function () {
            return this.role === "coach";
        }
    },

    coachingArea: {
        type: String,
        required: function () {
            return this.role === "coach";
        }
    }

}, { timestamps: true });

const User = mongoose.model("User", userSchema);

export default User;
