const express=require("express");
const app=express();
const mongoose=require("mongoose");
const path=require("path");
const methodOverride = require("method-override");
const Chat=require("./models/chat.js");
const port=8080;

app.set("view engine" , "ejs");
app.set("views" , path.join(__dirname , "views"));
app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname , "public")));

main().then(()=>{
    console.log("connection is created");
}).catch((err)=>{
    console.log(err);
})

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

app.get("/chat" , async(req, res)=>{
    let chats=await Chat.find();
    res.render("index.ejs" , {chats});
})

app.get("/chat/new", (req , res)=>{
    res.render("new.ejs");
})

app.post("/chat" , (req , res)=>{
    let {from , message , to}=req.body;
    let newChat=new Chat({
        from:from,
        message:message,
        to:to
    });
    newChat.save().then((res)=>{
        console.log("Chat are saved");
    }).catch((err)=>{
        console.log(err);
    });
    res.redirect("/chat");
})

app.get("/chat/:id/edit" , async(req , res)=>{
    let {id}=req.params;
    let chat=await Chat.findById(id);
    res.render("edit.ejs" , {chat});
})

app.patch("/chat/:id" , async(req , res)=>{
    let {id}=req.params;
    let {message}=req.body;
    await Chat.findByIdAndUpdate(id , {message});
    res.redirect("/chat");
})

app.delete("/chat/:id" ,async(req , res)=>{
    let {id}=req.params;
    await Chat.findByIdAndDelete(id);
    res.redirect("/chat");
});

app.get("/", (req, res)=>{
    res.send("working");
})

app.listen(port , ()=>{
    console.log("server is listening on 8080 port");
})