import express from 'express';
import { Server } from "socket.io";
import { createServer } from "http";

const app = express();
const server = createServer(app);
const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173",
        meathod: ["GET", "POST"],
        credential: true
    }
});

io.on("connection", (socket) => {
    console.log(`user connected: ${socket.id}`)

    socket.on("message", (data) => {
        console.log(data)
        io.emit("recive-message", data);
    })

    socket.on("disconnect", () => {
        console.log("user disconnect", socket.id);
    })
})

app.get("/", (req, res) => {
    res.send("hello world");
});

const Port = 3000;

server.listen(Port, () => {
    console.log(`Server is running on the port: ${Port}`)
});