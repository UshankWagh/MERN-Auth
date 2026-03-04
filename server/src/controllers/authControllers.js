import Customer from "../models/customerModel.js";
import ShopOwner from "../models/shopOwnerModel.js";
import bcrypt from "bcrypt";
import generateTokenAndSetCookie from "../utils/generateTokenAndSetCookie.js";

export const signinController = async (req, res) => {

    const { role, username, password } = req.body;

    try {

        let user = (role == 1) ? await ShopOwner.findOne({ username })
            : (role == 2) ? await Customer.findOne({ username })
                : null;

        user = user?._doc;

        if (!user) {
            return res.status(400).send({
                success: false,
                message: "Invalid Username OR Password"
            });
        }

        const isPasswordCorrect = await bcrypt.compare(password, user.password);

        if (!isPasswordCorrect) {
            return res.status(400).send({
                success: false,
                message: "Invalid Username OR Password"
            });
        }

        // Generate JWT token and Set cookie
        generateTokenAndSetCookie(res, { role, id: user._id });

        res.status(200).send({
            success: true,
            message: "User Logged in Successfully",
            user: { ...user, password: null }
        });

    } catch (error) {
        res.status(500).send({
            success: false,
            message: "Error in sign-in Controller : " + error
        });
    }
}

export const signupController = async (req, res) => {

    const { name, shopName, address, username, password, role } = req.body;

    try {

        let userExists;

        userExists = (role == 1) ? await ShopOwner.findOne({ username })
            : (role == 2) ? await Customer.findOne({ username })
                : null;

        userExists = userExists?._doc;

        if (userExists) {
            return res.status(400).send({
                success: false,
                message: "User with username already exist"
            });
        }

        // bcrypt hash
        const hash = await bcrypt.hash(password, 10);

        let user = (role == 1) ? new ShopOwner({ name, shopName, address, username, password: hash, role })
            : (role == 2) ? new Customer({ name, address, username, password: hash, role })
                : null

        console.log("user", role, user);

        user && await user.save();

        user = user?._doc;


        // Generate JWT token and Set cookie
        generateTokenAndSetCookie(res, { role, id: user._id });

        return res.status(200).send({
            success: true,
            message: "User registered Successfully",
            user: { ...user, password: null },
        });

    } catch (error) {
        res.status(500).send({
            success: false,
            message: "Error in sign-up Controller : " + error
        });
    }
}

export const logoutController = async (req, res) => {

    try {

        res.clearCookie('token', {
            path: '/',
            httpOnly: true,
            sameSite: 'lax',
            secure: false
        });

        res.status(200).send({
            success: true,
            message: "Logged Out Successfully",
        });

    } catch (error) {
        res.status(500).send({
            success: false,
            message: "Error in logout Controller : " + error
        });
    }
}

export const getUsersController = async (req, res) => {

    try {

        let users = await ShopOwner.find();
        users = [...users, await Customer.find()];

        // console.log(users);

        if (!users) {
            return res.status(400).send({
                success: false,
                message: "Error"
            });
        }

        console.log("cookies -> ", JSON.stringify(req.cookies));

        res.status(200).send({
            success: true,
            message: "Successfull",
            users,
        });

    } catch (error) {
        res.status(500).send({
            success: false,
            message: "Error in all users Controller : " + error
        });
    }
}

export const getUserController = async (req, res) => {

    const { role, id } = req.params;

    try {

        let user = (role == 1) ? await ShopOwner.find({ _id: id }, '-password')
            : (role == 2) ? await Customer.find({ _id: id }, '-password')
                : null

        console.log("user:", user);

        if (!user) {
            return res.status(400).send({
                success: false,
                message: "No User Found !!"
            });
        }

        res.status(200).send({
            success: true,
            message: "Successfull",
            user,
        });

    } catch (error) {
        res.status(500).send({
            success: false,
            message: "Error in get user Controller : " + error
        });
    }
}