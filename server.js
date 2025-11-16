const express = require("express");
const cors = require("cors");
const connectDB = require("./db");
const path = require("path");

const medicineRoutes = require("./routes/medicineRoutes");
const orderRoutes = require("./routes/orderRoutes");

connectDB();
const app = express();
app.use(cors());
app.use(express.json());



app.use("/api/medicines", medicineRoutes);
app.use("/api/orders", orderRoutes);


app.use(express.static(path.join(__dirname, "build")));

app.get(/.*/, (req, res) => {
  res.sendFile(path.join(__dirname, "build", "index.html"));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
