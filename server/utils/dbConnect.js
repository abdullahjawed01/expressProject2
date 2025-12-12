import mongoose from "mongoose";

import dotenv from "dotenv"

dotenv.config()

async function connect() {
    try {
        let DBURI = process.env.DBURI 
        await mongoose.connect(DBURI)
        console.log("Server is connected succesfully");
    } catch (error) {
        console.log(error);
    }
}
connect()