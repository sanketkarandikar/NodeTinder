import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect("mongodb+srv://sanket:lBU5xVKMUVRXdfz6@namastenode.vutkcjs.mongodb.net/DevTinder");
};