import Router from "express"
import {userController} from "./user.controller.js";

const userRoutes = Router()



userRoutes.post("/signup" , userController.signup);
userRoutes.post("/signin" , userController.signin);








export default userRoutes;