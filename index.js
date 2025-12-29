const express = require("express");
const dotenv = require("dotenv");
const { default: mongoose } = require("mongoose");
const cors = require("cors");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");
const app = express();

app.use(
    cors({
        origin: "*",
    })
);

dotenv.config();
app.use(express.json());

const  userRoutes  = require("./Routes/userRoutes");





const connectToDatabase = async () => {
    try {
        const connect = await mongoose.connect(process.env.MONGO_URI);
        console.log("Server is connected to Database");
        
    } catch (error) {
        console.log("Server is NOT connected to Database", error.message);
    }
};
connectToDatabase();


app.get("/", (request, response) => {
    response.send("API is running...");
});

app.use("/user", userRoutes);






// Error Handling middlewares
app.use(notFound);
app.use(errorHandler);


const port = process.env.PORT || 5050;
app.listen(port, console.log("Server is Running..."));











