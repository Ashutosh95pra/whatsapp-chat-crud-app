const mongoose=require("mongoose");
const Chat=require("./models/chat.js");

main().then(()=>{
    console.log("connection is created");
}).catch((err)=>{
    console.log(err);
})

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

let chats=[
    {
        from:"Mukut",
        to:"Ashu",
        message:"Whats app bro"
    },
    {
        from:"Shahe",
        to:"Ashu",
        message:"Ka haal ba ho"
    },
    {
        from:"Abhijeet",
        to:"Ashu",
        message:"Ka haal ba re"
    },
    {
        from:"Hamza",
        to:"Ashu",
        message:"aur kaisa hai"
    },
    {
        from:"Aadi",
        to:"Ashu",
        message:"aur kya haal hai bhai"
    },
    {
        from:"Kundan",
        to:"Ashu",
        message:"kaisan bada"
    },
    {
        from:"Nihal",
        to:"Ashu",
        message:"ka haal ba ho"
    },
    {
        from:"Chandan",
        to:"Ashu",
        message:"kaisan bade"
    },
    {
        from:"Sonal",
        to:"Ashu",
        message:"Ka karat bade"
    },
    {
        from:"Rajkumar",
        to:"Ashu",
        message:"ka ho ka hota"
    },
    {
        from:"Pankaj",
        to:"Ashu",
        message:"Aur bhai kaisa hai"
    },
    {
        from:"Alok",
        to:"Ashu",
        message:"Ka bhaiya"
    },
    {
        from:"Pragati",
        to:"Ashu",
        message:"Kaisan bade bhaiya"
    },
    {
        from:"Aniket",
        to:"Ashu",
        message:"kaisa hai bro"
    },
    {
        from:"Deepak",
        to:"Ashu",
        message:"Kaha bade"
    },
    {
        from:"Dhananjay",
        to:"Ashu",
        message:"Aur kaisa hai"
    },
    {
        from:"Aditay",
        to:"Ashu",
        message:"ka ho"
    }
]

Chat.insertMany(chats);