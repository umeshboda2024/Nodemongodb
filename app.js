

const express =require("express")
const { MongoClient, ObjectId } = require("mongodb")
const app = express()
const mongodbclient=require("mongodb").MongoClient
const obejctid=require("mongodb").ObjectId
const client=new mongodbclient("mongodb://localhost:27017/")
client.connect()
.then(() =>{
  console.log("connect succesfully");
  
})
.catch((error) =>{
  console.log(error);
  
})
const db=client.db("std1012")
const collection=db.collection("Studen123")



app.get("/"  ,async(req,res) =>{
   const  data = await collection.find().toArray()
   res.render("app.ejs",{data,edata:null})
    

})

app.get ("/CreateData" ,async(req,res) =>{
  const data =req.query
  if (data.id !== "")
  {
     await collection.updateOne({ _id: new  obejctid(data.id) }
 , {$set : data})
  }
  else{
   await collection.insertOne(data)
  }
  //  console.log(data);
  res.redirect("/")
})
app.get("/DeleteData/:id" ,async(req,res) =>{
  const deleteid =req.params.id
  await collection.deleteOne({_id: new  obejctid(deleteid)})
  res.redirect("/")
})
app.get("/Editdata/:id" ,async(req,res) =>{
  const editid=req.params.id
  const data = await collection.find().toArray()
  const edata= await collection.findOne({ _id: new  obejctid(editid) })

      res.render("app.ejs",{data,edata})
})



app.listen(3001)

