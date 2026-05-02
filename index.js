const express=require("express")
const app=express()
const mongoose=require("mongoose")
const obj=require("./model")

mongoose.connect("mongodb://localhost:27017/lab-practical")
app.use(express.urlencoded({extended:true}))
app.use(express.json())

app.get("/",async(req,res)=>{
    res.json({Message:"This is home route"})
})
app.post("/shorten",async (req,res)=>{
    
    const longUrl=req.body.url
    const shortId=Math.random().toString()

    const newUrl=new obj({
        longUrl:longUrl,shortId:shortId
    })
    await newUrl.save()

 res.json({message:"url shortend"})
})

app.listen(3000)
