import express from "express";
import cors from "cors";
import registerRoutes from "./routes/registerroute";
import donationRoutes from "./routes/donationroute";
import donorRoutes from "./routes/donorroutes"
import loginRoutes from "./routes/loginroutes"
import donorprofileRoutes from "./routes/donorprofileroutes"


const app = express();


app.use(cors());
app.use(express.json());
app.use("/api", registerRoutes);
app.use("/api/donation", donationRoutes);
app.use("/api/donor", donorRoutes)
app.use("/api", loginRoutes)
app.use("/api/user",donorprofileRoutes)

export default app;
