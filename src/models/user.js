import mongoose from "mongoose";
import jsonwebtoken from 'jsonwebtoken';

const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
    },
    lastName: {
        type: String,
    },
    emailId: {
        type: String,
        unique: true,
        required: true,
    },
    password: {
        type: String,
        required: true
    },
    age: {
        type: Number
    },
    gender: {
        type: String
    }
}, {
    timestamps: true
});

userSchema.methods.getJWT = async function() {
    const user = this;
    return jsonwebtoken.sign({ _id: user._id }, 'Sanket@k', {
        expiresIn: '1h'
    });
}

export const User = mongoose.model("User", userSchema);