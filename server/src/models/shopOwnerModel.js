import mongoose from "mongoose";

const Schema = mongoose.Schema;

const shopOwner = new Schema({
    name: {
        type: String,
        required: true
    },
    shopName: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: true
    },
    username: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: Number,
        enum: [1, 2],
    }
});

export default mongoose.model('shopOwner', shopOwner);