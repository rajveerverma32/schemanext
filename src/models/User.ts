import mongoose,{Schema,Document} from "mongoose";

export interface Message extends Document {
    content: string;
    createdAt: Date
}

const messageSchema: Schema<Message> = new Schema<Message>({
    content: {
         type: String, required: true },
         createdAt: { type: Date, 
            required: true, 
            default: Date.now }
})

export interface User extends Document {
    username: string;
    email: string;
    password: string;
    verifycodeexpires: Date;
    isAcceptingMessage: boolean;
    messages: Message[];
}

const UserSchema = new Schema<User>({
    username: { type: String, required: [true, "Username is required"] ,
    unique: true
    },
    email: { type: String, required: [true, "Email is required"] ,
    unique: true
    },
    password: { type: String, required: true },

    verifycodeexpires: { type: Date, required: [true, "Verify code expires is required"] },

    isAcceptingMessage: { type: Boolean, required: true },
    messages: { type: [messageSchema], required: true }
})
const userModel =( mongoose.models.User as mongoose.Model<User>) || mongoose.model<User>("User", UserSchema);

export default userModel;

