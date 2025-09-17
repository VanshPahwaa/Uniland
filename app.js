const express = require("express")
require("dotenv").config()
const app = express()
const dbStart = require("./common/db.js")
const frontEndRouter=require("./routes/frontend.js")
const MongoStore=require("connect-mongo")
const {upload}=require("./common/multerconfig.js")
const session=require('express-session')
const path = require("path");
const expressLayouts=require("express-ejs-layouts")

const authRouter=require("./routes/auth.js")
const propertyRouter=require("./routes/backend/property.js") 
const propertyAttributeRouter=require("./routes/propertyAttributeRoutes.js")
const leadRouter=require("./routes/lead.js")
const adminRouter=require("./routes/backend/admin.js")
const agentRouter=require("./routes/backend/agent.js")
const locationRouter=require("./routes/backend/location.js")
const bankRouter=require("./routes/backend/bank.js")



//middleware's
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(express.static(path.join(__dirname, 'public')));
// app.use(expressLayouts)

app.set("view engine","ejs")
app.set('views', path.join(__dirname, 'views'));
// app.set("views","./views")


// app.use(session({
//     secret: process.env.SESSION_SECRET,
//     saveUninitialized: false,// initialize session id only when any value is assigned to session object by server
//     resave: false,
//     store: MongoStore.create({
//         mongoUrl: process.env.DB_URL,
//         collectionName: "sessions",
//         ttl: 60// use to manipulate the duration of cookie on db it is 60 minutes
//     }),
//     cookie: {
//         // if production is true then request can be sent on https
//         secure: Boolean(process.env.PRODUCTION), //if true, cookie will be set on only on https  
//         httpOnly: true,// if set to true, will not be accessible by js
//         maxAge: 60 * 60 * 1000, // time limit on client side
//         sameSite:process.env.PRODUCTION?"None":"lax",
//         path: "/"// cookie will be sent by the browser to the server for every request starting with preceded by path /
//     }

// }))


//db connecting
dbStart().catch(error => {
    console.log("Error", error)
})




//routes
app.use("/",frontEndRouter);
app.use("/auth",authRouter);
app.use("/propertyAttribute",propertyAttributeRouter);
app.use("/leads",leadRouter)
app.use("/backend/admin",adminRouter)
app.use("/backend/location",locationRouter)
app.use("/backend/bank",bankRouter)
app.use("/backend/property",propertyRouter);
// app.use("/backend/agent",agentRouter)


app.use((req,res)=>{// in case route not found
    res.status(404).render("common/404.ejs")
})


//running server
app.listen(process.env.PORT, (req, res) => {
    console.log(process.env.PORT)
    console.log("app is running on port 8080");
})