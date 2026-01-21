import express from "express";
import cors from "cors";
import { env } from "./config/env";
import { clerkMiddleware } from '@clerk/express'

const app = express();

app.use(cors({origin: env.FRONTEND_URL}))
app.use(clerkMiddleware());
app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.get("/", (_req, res) => {
  res.json({
    message: "Welcome to Productify API - Powered by PostgreSQL, Drizzle ORM & Clerk Auth",
    endpoints: {
      users: "/api/users",
      products: "/api/products",
      comments: "/api/comments"
    } 
  }); 
});

app.listen(env.PORT, () => {
  console.log(`Server is up and running on PORT:3000`);
});
