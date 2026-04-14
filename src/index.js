import Fastify from "fastify";
import cors from "@fastify/cors"
import * as Q from "./db/index.js"
import { query } from "./utils/pg.js";



const app=Fastify()
await app.register(cors)


app.get("/books",async (req,res)=>{
    let {page=1,count=10,category=0}=(req.query)
    page=parseInt(page)||1
    count=parseInt(count)||10
    category=parseInt(category)||0



    
   return  await query(Q.BOOKS,category,page,count)
})





app.listen({port:Number(process.env.API_PORT)||2_000})