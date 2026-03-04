import jwt from "jsonwebtoken";
// import ShopOwner from "../models/shopOwnerModel.js";

export const authentic = async (req, res, next) => {

    const token = req.cookies.token;

    try {
        if (!token) {
            return res.status(200).send({
                success: false,
                message: "Not Authentic !! Access Denied !!",
                authStatus: process.env.STATUS_NOT_AUTHENTIC
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

        req.authData = decoded.data;

        next();

    } catch (error) {
        console.log(error);

        return res.status(400).send({
            success: false,
            message: "Error in auth Controller : " + error,
            authStatus: process.env.STATUS_NOT_AUTHENTIC        // CHECK
        });
    }
}

export const authorized = async (req, res, next) => {

    const { role } = req.params;

    try {
        // console.log("authorized:", role, req.authData.role);

        if (parseInt(role) !== req.authData.role) {
            return res.status(200).send({
                success: false,
                message: "You Are Not Supposed to do this !! Access Denied !!",
                role,
                authStatus: process.env.STATUS_NOT_AUTHORIZED
            });
        }

        next();

    } catch (error) {
        console.log(error);

        return res.status(400).send({
            success: false,
            message: "Error in auth Controller : " + error,
            authStatus: process.env.STATUS_NOT_AUTHORIZED       // CHECK
        });
    }
}