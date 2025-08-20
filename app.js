const express=require("express");
const app=express();
const mongoose=require("mongoose");
const path=require("path");
const methodOverride = require('method-override');

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/views"));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride('_method'));

mongoose.connect('mongodb://127.0.0.1:27017/pet_adopt')
  .then(() => console.log('Connected!')).catch(err=>{
    console.log(err);
  })

const petSchema=new mongoose.Schema({
    image:String,
    name:String,
    species:String,
    breed:String,
    age:Number
});

const Pet=mongoose.model("Pet",petSchema)

// index route
app.get("/pet",async (req,res)=>{
 let result= await Pet.find({});
//  console.log(result);
 res.render("index.ejs",{result});
});


//new

app.get("/pet/new",(req,res)=>{
    res.render("new.ejs")
})

// show

app.get("/pet/:id",async(req,res)=>{
    let {id}=req.params;
    console.log(id);
    let result=await Pet.findById(id);
    res.render("show.ejs",{result});
});

// post

app.post("/pet/add",async(req,res)=>{
    let {image,name,species,breed,age}=req.body;
        let pet=new Pet({
        image,
        name,
        species,
        breed,
        age
        });
        await pet.save();
        res.redirect("/pet");
    
});

// edit
app.get("/pet/:id/edit",async(req,res)=>{
    let {id}=req.params;
      let result=await Pet.findById(id);
    res.render("edit.ejs",{result});
    
  });


//update

app.put("/pet/:id",async(req,res)=>{
    let {id}=req.params;
 const updatedPet = await Pet.findByIdAndUpdate(id, req.body)
 res.redirect(`/pet/${id}`);
})


// delete
app.delete("/pet/:id",async(req,res)=>{
    const { id } = req.params;
    const deletedPet = await Pet.findByIdAndDelete(id);
    res.redirect("/pet")
})



app.listen(3000,()=>{
    console.log("server started");
})