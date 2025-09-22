import User from "../models/user-model.js";
import bcryptjs from "bcryptjs";

export const Signup = async (req, res) => {
  try {
    const {fullname, email, password} = req.body;

    const checkRegisterdUser = await User.findOne({ email });

    if(checkRegisterdUser){
      return res.status(400).json({
        success: false,
        message: "User already exists With same email"
      });
    }

    const salt = await bcryptjs.genSalt(10);
    const hashedPassword = await bcryptjs.hash(password, salt);

    // const hashedPassword = await bcryptjs.hash(password, 10);  ye v same kam karta.

    const newUser = new User({
      fullname,
      email,
      password : hashedPassword
    });

    if(newUser){
      await newUser.save();
      res.status(200).json({
        success: true,
        message: "User Created Successfully",
        user: {
          _id: newUser._id,
          fullname: newUser.fullname,
          email: newUser.email
        }
      });
    }
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "Something went wrong! please try again"
    });
  }
}

export const login = async (req, res) => {
  try {
    const {email, password} = req.body;

    const checkRegisterdUser = await User.findOne({ email });

    if(!checkRegisterdUser){
      return res.status(404).json({
        success: false,
        message: "User Not found. please signup first."
      });
    }

    const checkPass = await bcryptjs.compare(password, checkRegisterdUser.password);

    if(!checkPass){
      res.status(400).json({
        success: false,
        message: "Invalid credential"
      });
    }else{
      res.status(200).json({
        message: "Login successfull",
        user: {
          _id: checkRegisterdUser._id,
          fullname: checkRegisterdUser.fullname,
          email: checkRegisterdUser.email
        }
      });
    }

  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "Something went wrong! please try again"
    });
  }
}