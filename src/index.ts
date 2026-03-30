import express from "express";

const app = express();
const PORT = 8000;

app.use(express.json());

app.use((req, res, next) => {
  const date_time = Date.now();
  console.log("date_time = " + date_time);

  next();
});

const router = express.Router();

router.get("/", (req, res) => {
  res.send("Hello World!");
});

app.use("/", router);

app.listen(PORT, () => {
  console.log("Server started on port: " + PORT);
  console.log(`http://127.0.0.1:${PORT}`);
});
