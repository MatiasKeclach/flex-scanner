const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);

// middlewares
app.use(cors());
app.use(express.json());

// socket.io
const io = new Server(server, {
  cors: {
    origin: "*"
  }
});

// ---- RUTA BASE ----
app.get("/", (req, res) => {
  res.send("Backend funcionando 🚀");
});

// ---- SOCKET ----
io.on("connection", (socket) => {
  console.log("Cliente conectado:", socket.id);

  socket.on("disconnect", () => {
    console.log("Cliente desconectado:", socket.id);
  });
});

// ---- ENDPOINT DE SCAN ----
// acá va a llegar lo que escanees desde React
app.post("/scan", (req, res) => {
  const data = req.body;

  console.log("📦 Escaneo recibido:", data);

  // emitir a todos los dashboards en tiempo real
  io.emit("nuevo_escaneo", data);

  res.json({
    ok: true,
    message: "Escaneo recibido",
    data
  });
});

// ---- START SERVER ----
const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`Servidor en puerto ${PORT}`);
});