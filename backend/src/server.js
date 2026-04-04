import express from 'express';
import { Server } from 'socket.io'
import { createServer } from 'http'

const app = express()
const server = createServer(app)

const io = new Server(server, {
  cors: {
    origin: ["http://localhost:5173"],
    methods: ["GET", "POST"]
  }
});

const PORT = process.env.PORT | 3000

app.use('/', (req, res) => {
    res.json({message: "Legitiguessr Backend."})
})

io.on('connection', socket => {
    console.log(`New User Joined! Socket ID: ${socket.id}`)
})

server.listen(PORT, () => {
    console.log(`Legitiguessr WebSocket on Port: ${PORT}`)
})
