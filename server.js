import express from "express";
import cors from "cors";
import productsRoute from "./routes/products.js";

const app = express();

app.use(express.static("public"));
app.use(cors());

app.get("/", (req, res) => {
  res.send("<h1>Hello, Express.js Server here!</h1>");
});

app.get("/products/debug-sentry", (req, res) => {
  console.log("Sentry Error thrown!");
  throw new Error("My first Sentry error!");
});

app.use("/products", productsRoute);

const port = 3001;

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
