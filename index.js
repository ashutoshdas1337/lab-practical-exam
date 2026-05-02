const express=require("express")
const app=express()
const mongoose=require("mongoose")
const obj=require("./model")

mongoose.connect("mongodb://localhost:27017/lab-practical/url_shortner")
app.use(express.urlencoded({extended:true}))

app.get("/",async(req,res)=>{
    res.json({Message:"This is home route"})
})
app.post("/shorten",(req,res)=>{
    
    const original_url=req.body.url
    const short_url=Math.random()
    short_url=short_url.toString()
    const newUrl=new obj({
        Url:original_url,shortURL:short_url
    })
    await newUrl.save()

 res.json({message:"url shortend"})
})

app.listen(3000)
