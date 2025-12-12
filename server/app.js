import express from "express"
import dotenv from "dotenv"
dotenv.config()

const app = express()

app.use(express.json())
const PORT = process.env.PORT 


// importd 

import "./utils/dbConnect.js"
import router from "./controllers/users.js/index.js"
import middleware from "./auth/auth.js"
import privaterouter from "./controllers/private/index.js"

app.get("/",(req,res)=>{
    try {
        res.status(200).json({msg:"This is cfi test api"})
    } catch (error) {
        console.log(error);
        res.status(500).json(error)
    }
})


app.use("/users",router)
app.use(middleware)
app.use("/private",privaterouter)



app.listen(PORT,()=>{
    console.log(`http://localhost:${PORT}`);
})