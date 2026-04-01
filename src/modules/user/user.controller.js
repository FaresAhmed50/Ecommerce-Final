import {userService} from "./user.service.js";
import prisma from "../../../prisma/prisma.client.js";

export const userController = {

    async signup(req , res , next) {

        const data = req.body;

        const user = await userService.signup(data);

        return res.status(200).json({
            status: "user created successfully",
            user
        })
    },


    async signin(req , res , next) {

        const data = req.body;
        const payload = await userService.signin(data);

        return res.status(200).json({
            status: "user logind successfully",
            user : payload.user,
            accessToken: payload.accessToken,
            refreshToken: payload.refreshToken,
        })
    }
}