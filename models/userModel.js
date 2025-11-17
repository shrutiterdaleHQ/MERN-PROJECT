import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    name: String, 
    lastName: {
        type: String, 
        default:'lastName'
    }, 
    location: {
        type: String, 
        default: 'Frankfurt'
    },
    email: String, 
    password:String, 
    role: {
       type: String, 
       enum: ['user', 'admin'], 
       default: 'user', 
    }, 
    avatar: String,
    avatarPublicID: String
});

UserSchema.methods.deletePassword = function() {
    const userInJSON = this.toObject();
    delete  userInJSON.password;
    return userInJSON;
}

export default mongoose.models.User || mongoose.model('User', UserSchema);
