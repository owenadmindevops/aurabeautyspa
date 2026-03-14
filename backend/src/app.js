const express = require("express");
const cors = require("cors");
require("dotenv").config();

const bookingsRouter = require("./routes/bookings");
const paymentsRouter = require("./routes/payments");
const servicesRouter = require("./routes/services");

const app = express();   // <-- this line was missing

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/bookings", bookingsRouter);
app.use("/api/payments", paymentsRouter);
app.use("/api/services", servicesRouter);

const PORT = process.env.PORT || 5001; // changed to 5001
app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});

