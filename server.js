const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);

// middlewares
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// socket
const io = new Server(server, {
  cors: {
    origin: "*"
  }
});

// test API
app.get("/", (req, res) => {
  res.send("Backend funcionando 🚀");
});

// conexión socket
io.on("connection", (socket) => {
  console.log("Cliente conectado:", socket.id);
});

// endpoint scan
app.post("/scan", (req, res) => {
  const data = req.body;

  console.log("📦 Scan recibido:", data);

  io.emit("nuevo_escaneo", data);

  res.json({ ok: true, data });
});

// PORT para Render
const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log("Servidor iniciado en puerto", PORT);
});