const express = require("express");
const app = express();

const userRoutes = require("./routes/User");
const courseRoutes = require("./routes/Course");
const profileRoutes = require("./routes/Profile");
const paymentRoutes = require("./routes/Payments");

const database = require("./config/database");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const {cloudinaryConnect} = require("./config/cloudinary");
const fileupload = require("express-fileupload");
const dotenv = require("dotenv");

dotenv.config();
const PORT = process.env.PORT || 4000;

database.connect();
app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin : "http://localhost:3000",
    credentials : true
}));
app.use(fileupload({
    useTempFiles : true,
    tempFileDir : "/temp"
}));

cloudinaryConnect();

app.use("/api/v1/auth",userRoutes);
app.use("/api/v1/profile",profileRoutes);
app.use("/api/v1/course",courseRoutes);
app.use("/api/v1/payment",paymentRoutes);

app.get("/",(req,res) => {
    return req.status(200).json({
        success : true,
        message : "your app is running ...."
    })
});

app.listen(PORT,() => {
    console.log(`app is running at PORT ${PORT}`);
});

module.exports = app;
