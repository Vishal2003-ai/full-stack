'use client'
import express from "express"; // module js 

const app = express()
app.use(express.static('dist'));

app.get('/',(req,res) =>{
    res.send("Server is ready");
});
// studnet data
app.get('/api/data',(req,res) =>{
    const data =[
        {
            id:1,
            name:"vishal",
            age:20,
            phoneno:"8923777031"
        }, {
            id:2,
            name:"raj",
            age:22,
            phoneno:"8923777031"
        },
         {
            id:3,
            name:"rajat",
            age:22,
            phoneno:"8923777031"
        },
         {
            id:4,
            name:"ayush",
            age:21,
            phoneno:"8923777031"
        },
        {
            id:5,
            name:"ayush",
            age:21,
            phoneno:"8923777031"
        }
    ];
    res.send(data)

    
})

const port = process.env.PORT || 3000

app.listen(port,() =>{
    console.log(`server at http://localhost:${port}`);
    
})