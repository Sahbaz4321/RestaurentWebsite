import mongoose from "mongoose";

export const dbConnection=()=>{
    mongoose.connect(process.env.MONGO_URI,{
        dbName:"RESTAURENT",
    }).then(()=>{
        console.log("CONNECTED TO DATABASE SUCCESSFULLY ");

    }).catch(err=>{console.log(`some error occured white connecting to database ${err}`)});

}
