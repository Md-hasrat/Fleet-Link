import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { generateCustomId } from "../middlewares/generateCustom.js";

const userSchema = new mongoose.Schema({
    userId: {
        type: String,
        unique: true
    },
    name: {
        type: String,
        required: true
    },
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
        enum: ["admin", "customer"],
        required: true
    },
});

// Generate custom userId
userSchema.pre("save", async function (next) {
    if (!this.userId) {
        this.userId = await generateCustomId("User", "USR");
    }
    // Hash password
    if (this.isModified("password")) {
        this.password = await bcrypt.hash(this.password, 10);
    }
    next();
});

// Compare password method
userSchema.methods.comparePassword = async function (enteredPassword) {
    return bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model("User", userSchema);
export default User;
