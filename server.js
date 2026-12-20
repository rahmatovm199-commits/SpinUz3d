const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const crypto = require("crypto");

const app = express();
const server = http.createServer(app);
const io = new Server(server);
const PORT = process.env.PORT || 3000;

app.use(express.static("public"));
app.get("/health", (_req, res) => res.json({ ok: true, app: "SpinUz 3D" }));

// Demo identity only. Before public launch, verify Telegram initData on the server.
const rooms = new Map();

function makeCode() {
  return Math.random().toString(36).slice(2, 6).toUpperCase();
}
function safeName(value) {
  return String(value || "Mehmon").replace(/[<>]/g, "").trim().slice(0, 24) || "Mehmon";
}
function roomState(code) {
  const room = rooms.get(code);
  return room ? { code, players: [...room.players.values()], spinning: room.spinning } : null;
}

io.on("connection", socket => {
  socket.on("room:create", ({ name }, done = () => {}) => {
    let code = makeCode();
    while (rooms.has(code)) code = makeCode();
    rooms.set(code, { players: new Map(), spinning: false });
    joinRoom(socket, code, name, done);
  });

  socket.on("room:join", ({ code, name }, done = () => {}) => {
    code = String(code || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6);
    if (!rooms.has(code)) return done({ ok: false, error: "Bunday xona topilmadi." });
    joinRoom(socket, code, name, done);
  });

  socket.on("chat:send", ({ code, name, message }) => {
    const room = rooms.get(code);
    const text = String(message || "").trim().slice(0, 180);
    if (!room || !text) return;
    io.to(code).emit("chat:new", { name: safeName(name), message: text, at: Date.now() });
  });

  socket.on("spin:start", ({ code }) => {
    const room = rooms.get(code);
    if (!room || room.spinning || room.players.size < 2) return;
    room.spinning = true;
    const players = [...room.players.values()];
    const winner = players[crypto.randomInt(players.length)];
    io.to(code).emit("spin:result", { winner, duration: 4200 });
    setTimeout(() => {
      const current = rooms.get(code);
      if (current) {
        current.spinning = false;
        io.to(code).emit("room:update", roomState(code));
      }
    }, 4400);
  });

  socket.on("disconnect", () => {
    for (const [code, room] of rooms) {
      if (room.players.delete(socket.id)) {
        io.to(code).emit("room:update", roomState(code));
        if (room.players.size === 0) rooms.delete(code);
      }
    }
  });
});

function joinRoom(socket, code, name, done) {
  const room = rooms.get(code);
  if (!room) return done({ ok: false, error: "Xona topilmadi." });
  const player = { id: socket.id, name: safeName(name) };
  room.players.set(socket.id, player);
  socket.join(code);
  io.to(code).emit("room:update", roomState(code));
  done({ ok: true, code, player });
}

server.listen(PORT, () => console.log(`SpinUz 3D listening on ${PORT}`));
