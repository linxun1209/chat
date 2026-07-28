import { NextRequest } from "next/server";
import { Server as SocketIOServer } from "socket.io";
import type { Socket } from "socket.io";
import { Server as HTTPServer } from "http";
import {
  setIO, addToPool, removeFromPool, findMatch,
  notifyMatch, createRoom, addMessageToRoom,
  getRoomBySocket, removeRoom, getWaitingCount,
} from "@/lib/matching";

let io: SocketIOServer | null = null;

export async function GET(req: NextRequest) {
  if (io) {
    return new Response("Socket.io server already running", { status: 200 });
  }

  const httpServer: HTTPServer = (req as any).socket?.server?.server || (req as any).socket?.server;

  if (!httpServer) {
    return new Response("No HTTP server available", { status: 500 });
  }

  io = new SocketIOServer(httpServer, {
    path: "/api/socket",
    addTrailingSlash: false,
    cors: { origin: "*", methods: ["GET", "POST"] },
    transports: ["websocket", "polling"],
  });

  setIO(io);

  io.on("connection", (socket: Socket) => {
    socket.on("start-search", (data) => {
      const user = {
        socketId: socket.id,
        identity: data.identity,
        preferences: data.preferences,
        timestamp: Date.now(),
      };
      addToPool(user);

      const match = findMatch(user);
      if (match) {
        const matchSocket = io?.sockets.sockets.get(match.socketId);
        if (matchSocket) {
          const roomId = createRoom(socket.id, match.socketId);
          socket.join(roomId);
          matchSocket.join(roomId);
          notifyMatch(socket, matchSocket, user, match);
          socket.emit("room-joined", { roomId });
          matchSocket.emit("room-joined", { roomId });
        }
      } else {
        socket.emit("searching", { waitingCount: getWaitingCount() });
      }
    });

    socket.on("cancel-search", () => {
      removeFromPool(socket.id);
      socket.emit("search-cancelled");
    });

    socket.on("send-message", (data) => {
      const room = getRoomBySocket(socket.id);
      if (room) {
        const message = {
          id: data.id,
          text: data.text,
          senderId: data.senderId,
          senderName: data.senderName,
          timestamp: data.timestamp,
        };
        addMessageToRoom(room.roomId, message);
        io?.to(room.roomId).emit("new-message", message);
      }
    });

    socket.on("disconnect", () => {
      removeFromPool(socket.id);
      const room = getRoomBySocket(socket.id);
      if (room) {
        io?.to(room.roomId).emit("partner-disconnected");
        removeRoom(room.roomId);
      }
    });

    socket.on("typing", () => {
      const room = getRoomBySocket(socket.id);
      if (room) {
        socket.to(room.roomId).emit("partner-typing");
      }
    });

    socket.on("find-new-match", () => {
      const room = getRoomBySocket(socket.id);
      if (room) {
        io?.to(room.roomId).emit("partner-left");
        removeRoom(room.roomId);
      }
      socket.emit("back-to-matching");
    });

    socket.on("report-user", (data) => {
      const room = getRoomBySocket(socket.id);
      if (room) {
        io?.to(room.roomId).emit("user-reported", { reason: data.reason });
        removeRoom(room.roomId);
      }
    });
  });

  return new Response("Socket.io server started", { status: 200 });
}
