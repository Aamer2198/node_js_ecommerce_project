import express from "express";
import colors from "colors";
import dotenv from "dotenv";
import morgon from "morgan";
import connectDb from "./config/db.js";
import authRoute from "./router/authRoute.js";
import categoryRoutes from "./router/categoryRoutes.js";
import productRoute from "./router/productRoute.js";

// config env
dotenv.config();

//Database connect
connectDb();

//port
const port = process.env.PORT; //|| 8080;
console.log(port);

//rest object
const app = express();

//middlewares
app.use(express.json());
app.use(morgon("dev"));

//routing

app.use("/api/v1/auth", authRoute);
app.use("/api/v1/category", categoryRoutes);
app.use("/api/v1/product", productRoute);

//rest api
app.get("/", (req, res) => {
  res.send("<h1>Welcome to Server</h1>");
});

app.listen(port, () => {
  console.log(
    `Server  running on  ${process.env.DEV_MODE} on port ${port}`.bgCyan.black
  );
});
