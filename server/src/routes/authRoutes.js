import express from "express";
import { getUserController, getUsersController, logoutController, signinController, signupController } from "../controllers/authControllers.js";
import { authentic, authorized } from "../middlewares/authMiddleware.js";

const router = express.Router();


router.get("/", getUsersController);


// Frontend route protection
// recieve role    --->>    send true / false to signify authentic and authorized user/token\
router.get("/:role/is-authorized", authentic, authorized, (req, res) => {
    res.status(200).send({
        success: true,
        message: "Authentic & Authorized User",
        authStatus: process.env.STATUS_AUTHENTIC
    });
});

router.get("/:role/is-authentic", authentic, (req, res) => {
    res.status(200).send({
        success: true,
        message: "Authentic",
        authStatus: process.env.STATUS_AUTHORIZED
    });
});


router.post("/signin", signinController);

router.post("/signup", signupController);

router.post("/logout", logoutController);


// Protected routes,  Just for Eg., 
// for this, need to pass { role } for authorization
router.get("/:role/:id/profile", authentic, authorized, getUserController); // http://localhost:8000/api/auth/1/693d12610f9403a0701b14b2/profile

export default router;