import jwt from "jsonwebtoken";

export const createJWT = (payload) => {
    const tocken = jwt.sign(payload, process.env.JWT_SECRET,  {
        expiresIn: process.env.JWT_EXPIRES_IN
    });
    return tocken;
}

export const verifyJWT = (cookie) => {
    const decoded = jwt.verify(cookie, process.env.JWT_SECRET);
    return decoded;
}