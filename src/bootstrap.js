import userRoutes from "./modules/user/user.routes.js";


export const bootstrap = (app , express) => {

    app.use(express.json());


    app.use("/user" , userRoutes);



}