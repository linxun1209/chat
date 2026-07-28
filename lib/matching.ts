import { Server as SocketIOServer } from "socket.io";
import type { Socket } from "socket.io";

interface WaitingUser {
  socketId: string;
  identity: {
    id: string;
    name: string;
    avatarColor: string;
    avatarLetter: string;
  };
  preferences?: {
    gender?: string;
    minAge?: number;
    maxAge?: number;
  };
  timestamp: number;
}

const waitingPool: WaitingUser[] = [];
let io: SocketIOServer | null = null;

export function setIO(server: SocketIOServer) {
  io = server;
}

export function addToPool(user: WaitingUser) {
  waitingPool.push(user);
}

export function removeFromPool(socketId: string) {
  const idx = waitingPool.findIndex((u) => u.socketId === socketId);
  if (idx !== -1) waitingPool.splice(idx, 1);
}

export function findMatch(user: WaitingUser): WaitingUser | null {
  const prefs = user.preferences || {};
  for (let i = waitingPool.length - 1; i >= 0; i--) {
    const candidate = waitingPool[i];
    if (candidate.socketId === user.socketId) continue;

    if (Date.now() - candidate.timestamp > 60000) {
      waitingPool.splice(i, 1);
      continue;
    }

    if (prefs.gender && prefs.gender !== "all") {
      continue;
    }
    if (prefs.minAge || prefs.maxAge) {
      continue;
    }
    return candidate;
  }
  return null;
}

export function notifyMatch(socketA: Socket, socketB: Socket, userA: WaitingUser, userB: WaitingUser) {
  socketA.emit("matched", { partner: userB.identity });
  socketB.emit("matched", { partner: userA.identity });
  removeFromPool(socketA.id);
  removeFromPool(socketB.id);
}

const chatRooms = new Map<string, { messages: any[]; partnerA: string; partnerB: string }>();

export function createRoom(partnerA: string, partnerB: string): string {
  const roomId = `room_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
  chatRooms.set(roomId, { messages: [], partnerA, partnerB });
  return roomId;
}

export function addMessageToRoom(roomId: string, message: any) {
  const room = chatRooms.get(roomId);
  if (room) {
    room.messages.push(message);
    if (room.messages.length > 100) {
      room.messages.splice(0, room.messages.length - 100);
    }
  }
}

export function getRoomBySocket(socketId: string): { roomId: string; partnerId: string } | null {
  for (const [roomId, room] of chatRooms.entries()) {
    if (room.partnerA === socketId) return { roomId, partnerId: room.partnerB };
    if (room.partnerB === socketId) return { roomId, partnerId: room.partnerA };
  }
  return null;
}

export function removeRoom(roomId: string) {
  chatRooms.delete(roomId);
}

export function getWaitingCount(): number {
  return waitingPool.filter(u => Date.now() - u.timestamp < 60000).length;
}
