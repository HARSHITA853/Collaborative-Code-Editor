const express = require("express");
require("dotenv").config();
// socket
const { Server } = require("socket.io");
const http = require("http");
const ACTIONS = require("../src/Components/Actions");
// cors
const cors = require("cors");

// db connection
require("./db/conn");

// all the routes
const runRouter = require("./routes/run");
const filesRouter = require("./routes/file");
const userRouter = require("./routes/user");

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cors());

// Routes for the user
app.use("/api/auth", userRouter);
app.use("/api", runRouter);
app.use("/api/files", filesRouter);


// socket work from here
const server = http.createServer(app);
const userSocketMap = {}; 
const messageList =[];
//should create a database in order to save the info about the server in case if server closed then all will get cleared

function getAllConnectedClients(roomId) {
  // map
  return Array.from(io.sockets.adapter.rooms.get(roomId) || []).map(
    (socketId) => {
      return {
        socketId,
        username: userSocketMap[socketId],
      };
    }
  );
}
const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
  },
});

io.on("connection", (socket) => {
  socket.on(ACTIONS.JOIN, ({ roomId, username }) => {
    userSocketMap[socket.id] = username;
    socket.join(roomId);
    const clients = getAllConnectedClients(roomId);
    clients.forEach(({ socketId }) => {
      io.to(socketId).emit(ACTIONS.JOINED, {
        clients,
        username,
        socketId: socket.id,
      });
    });
    socket.on(ACTIONS.CODE_CHANGE, ({ roomId, code }) => {
      // console.log(roomId,code)
      socket.in(roomId).emit(ACTIONS.CODE_CHANGE, { code });
    });
    socket.on(ACTIONS.SYNC_CODE, ({ socketId, code }) => {
      console.log("Sync Code ",code)
      io.to(socketId).emit(ACTIONS.CODE_CHANGE, { code });
    });

    // send message
    socket.on(ACTIONS.SENDMESSAGE, ({ roomId, username, message, time }) => {
      // console.log(roomId, username, message, time);
      messageList.push({
        roomId: roomId,
        username: username,
        message: message,
        time:time,
        type:"send"})
        console.log(messageList)
      socket
        .to(roomId)
        .emit(ACTIONS.RECEIVEMESSAGE, { roomId, username, message, time });
    });
    // sync message
    socket.on(ACTIONS.SYNC_MESSAGE, ({ socketId }) => {
      io.to(socketId).emit(ACTIONS.CODE_CHANGE, { messageList });
    });

    socket.on("disconnecting", () => {
      const rooms = [...socket.rooms];
      rooms.forEach((roomId) => {
        socket.in(roomId).emit(ACTIONS.DISCONNECTED, {
          socketId: socket.id,
          username: userSocketMap[socket.id],
          clients,
        });
      });
      delete userSocketMap[socket.id];
      socket.leave();
    });
  });
});

// socket complete here
const PORT = 5000;
server.listen(PORT, () => console.log(`Listening on port ${PORT}`));
