import mongoose from "mongoose";

const connectionSchema = new mongoose.Schema({
    fromId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
    },
    toId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },
    status: {
        type: String,
        required: true,
        enum: {values: ['ignored', 'interested', 'accepted', 'rejected'],
            message: `{VALUE} is incorrect type `
        }
    }
}, 
    {
        timestamps: true
    });

    connectionSchema.pre('save', async function() {
        const req = this;
        if (req.fromId.equals(req.toId)) {
            throw new Error('Cannot send request to yourself!');
        }
    })

    export const Connection = mongoose.model("connection", connectionSchema);