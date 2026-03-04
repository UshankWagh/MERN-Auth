import jwt from "jsonwebtoken";
import { sessionTimeInSeconds } from "./data.js";

const generateTokenAndSetCookie = (res, payload) => {

    const token = jwt.sign({
        data: payload
    }, process.env.JWT_SECRET_KEY, { expiresIn: sessionTimeInSeconds });

    res.cookie('token', token, {
        path: '/',
        expires: new Date(Date.now() + sessionTimeInSeconds * 1000),
        httpOnly: true,
        sameSite: 'lax', // Prevent CSRF attacks
        secure: false
    });

}

export default generateTokenAndSetCookie;