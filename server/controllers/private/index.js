import express from "express"
import userModel from "../../models/User/User.js"


const router = express.Router()

router.get("/getall",async (req,res)=>{
    try {
        let check = await userModel.find()
    } catch (error) {
        console.log(error);
    }
})

router.put("/update/:email",async(req,res)=>{
    try {
        let email = req.params.email 
        let user = req.body
        let check = await userModel.findOneAndUpdate({email},{$set: user})


        res.status(200).json(check)
    } catch (error) {
        console.log(error);
        res.status(500).json(error)
    }
})

router.delete("/delete/:email",async(req,res)=>{
    try {
        let email = req.params.email 
        let check = await userModel.findOneAndDelete({email})

        res.status(200).json(check)
        
    } catch (error) {
        console.log(error);
        res.status(500).json(error)
    }
})

export default router