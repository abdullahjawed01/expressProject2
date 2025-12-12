import express from "express";
import userModel from "../../models/User/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"
import sendEmail from "../../utils/sendEmail.js";

import sendSMS from "../../utils/sendSMS.js";
const router = express.Router();

router.get("/getall", async (req, res) => {
  try {
    let check = await userModel.find();
    res.status(200).json({ msg: check });
  } catch (error) {
    console.log(error);
    res.status(500).json(error);
  }
});

router.post("/register", async (req, res) => {
  try {
    let { email, password, phone, fullName, age } = req.body;
    // user exist

    let check = await userModel.findOne({ email });
    if (check) {
      return res.status(401).json({ msg: "The email already exist " });
    }

    // bcrypt
    let hashpass = await bcrypt.hash(password, 10);

    // verify email
    let emailToken = Math.random().toString(36).slice(2, 10);
    let phoneToken = Math.random().toString(36).slice(2, 10);
    // verify phone

    let userBody = {
      fullName,
      email,
      age,
      phone,
      password: hashpass,
      isVerifiedToken: {
        email: emailToken,
        phone: phoneToken,
      },
    };

    await userModel.create(userBody);
    let emailUrl = `http://localhost:8080/users/email-verify/${emailToken}`;
    let phoneUrl = `http://localhost:8080/users/phone-verify/${phoneToken}`;
    console.log(emailUrl);
    console.log(phoneUrl);
    await sendEmail(
      email,
      "Please Verify Link",
      `Please Verify this Link ${emailUrl}`
  );

    // sendSMS

    await sendSMS(phone, `Please click the link below ${phoneUrl}`);
    res.status(200).json(userBody,"registered succesfully")
  } catch (error) {
    console.log(error);
    res.status(500).json(error);
  }
});

router.get("/email-verify/:emailToken", async (req, res) => {
  try {
    let emailToken = req.params.emailToken;

    if (!emailToken) {
      return res.status(400).json({ msg: "Email not found" });
    }

    let user = await userModel.findOne({
      "isVerifiedToken.email": emailToken,
    });

    user.isVerified.email = true;
    user.isVerifiedToken.email = null;

    await user.save(); // final update
    res.status(200).json({ msg: "Email verified" });
  } catch (error) {
    console.log(error);
    res.status(500).json(error);
  }
});


router.get("/phone-verify/:phoneToken", async (req, res) => {
  try {
    let phoneToken = req.params.phoneToken;

    if (!phoneToken) {
      return res.status(400).json({ msg: "phone not found" });
    }

    let user = await userModel.findOne({
      "isVerifiedToken.phone": phoneToken,
    });

    user.isVerified.phone = true;
    user.isVerifiedToken.phone = null;

    await user.save(); // final update
    res.status(200).json({ msg: "phone verified" });
  } catch (error) {
    console.log(error);
    res.status(500).json(error);
  }
});

router.post("/login",async(req,res)=>{
    try {
        let {email,password} = req.body 
        let check = await userModel.findOne({email})
        if(!check){
            return res.status(401).json("user not found")
        }
        
        let user = await userModel.findOne({ email });
    if (!user) {
      return res.status(400).json({ msg: "register " });
    }

    if (!user.isVerified.email && !user.isVerified.phone) {
      return res.status(400).json({ msg: "please verify your account" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ msg: "Invalid Creds " });
    }

    let payload = {
      id: user._id,
      email,
    };

    const token = jwt.sign(payload, "abdullah", { expiresIn: "1D" });
    res.status(200).json({ msg: "Login success", token: token });





    } catch (error) {
        console.log(error);
        res.status(500).json(error)
    }
})





export default router;
