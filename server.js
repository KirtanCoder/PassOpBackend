const express = require('express')
require('dotenv').config()
const mongoose = require("mongoose");
const Password = require("./models/Password");
const cors = require("cors");

const app = express()
//Ye JSON body ko read karne ke liye hota hai//
app.use(express.json());
app.use(cors());


const port = 8080

mongoose.connect(process.env.MONGO_URL)
    .then(() => console.log("MongoDB Atlas connected ✅"))
    .catch(err => console.log(err));


app.get("/password", async (req, res) => {

    const passwords = await Password.find()
    console.log("passwords are :" + passwords)
    res.status(200).json(passwords);
})

app.post("/password", async (req, res) => {

    const { site, username, password } = req.body;

    const newPassword = new Password({
        site,
        username,
        password,
    })

    await newPassword.save()

})

app.delete("/password/:id",async(req,res)=>{
    const {id} = req.params
const deletedPass = await Password.findByIdAndDelete(id)

 res.status(200).json({
      success: true,
      message: "Password deleted successfully",
    });

})


app.put("/password/edit/:id",async (req,res)=>{
    const {id} = req.params
const {site,username,password} =req.body

    const edited = await Password.findByIdAndUpdate(id,{
        site,
        username,
        password,
    },
 { new: true },
)




    console.log(edited)
})

app.listen(port, () => {
    console.log("server started")
})