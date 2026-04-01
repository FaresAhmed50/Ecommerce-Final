import express from 'express';
import dotenv from "dotenv";
import {bootstrap} from "./src/bootstrap.js";

dotenv.config();

const app = express();

bootstrap(app, express);


app.listen(3000 , () => {
    console.log('Server started on port 3000!');
})