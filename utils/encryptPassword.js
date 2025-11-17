import bcrypt from "bcryptjs";

 export const encryptPassword  =  async (password) => {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    return hashedPassword;
};

export const comparePasswords = async (plainTextPassword, hashedPassword) => {
       const doesPasswordMatch= await bcrypt.compare(plainTextPassword, hashedPassword);
       return doesPasswordMatch;
}


