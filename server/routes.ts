import type { Express } from "express";
import { createServer, type Server } from "http";
import { Server as SocketIOServer } from "socket.io";
import { db } from "./db";
import { users, friendRequests, friendships, gameRooms, gameHistory } from "@shared/schema";
import { insertUserSchema, loginUserSchema } from "@shared/schema";
import { hashPassword, verifyPassword, generateToken } from "./auth";
import { authenticateToken, type AuthRequest } from "./middleware";
import { eq, or, and, sql, ne } from "drizzle-orm";

// Word list for the game
const WORD_LIST = [
  "ELEPHANT", "GIRAFFE", "TIGER", "MONKEY", "PENGUIN", "DOLPHIN",
  "BUTTERFLY", "RAINBOW", "MOUNTAIN", "OCEAN", "SUNSET", "CASTLE",
  "ROCKET", "GUITAR", "PIANO", "CAMERA", "BICYCLE", "AIRPLANE",
  "PIZZA", "HAMBURGER", "ICECREAM", "CUPCAKE", "APPLE", "BANANA"
];

// Store online users and their socket IDs
const onlineUsers = new Map<string, string>(); // userId -> socketId
const socketToUser = new Map<string, string>(); // socketId -> userId

// Store active game rooms in memory
const activeRooms = new Map<string, {
  players: Map<string, any>;
  currentDrawer: string | null;
  currentWord: string | null;
  roundStartTime: number | null;
  roundNumber: number;
  maxRounds: number;
  scores: Map<string, number>;
  hasGuessed: Set<string>;
  strokes: any[];
}>();

function generateRoomCode(): string {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
}

function getRandomWord(): string {
  return WORD_LIST[Math.floor(Math.random() * WORD_LIST.length)];
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth routes
  app.post("/api/auth/signup", async (req, res) => {
    try {
      const data = insertUserSchema.parse(req.body);
      const hashedPassword = await hashPassword(data.password);
      
      const [user] = await db.insert(users).values({
        email: data.email,
        username: data.username,
        password: hashedPassword,
      }).returning();

      const token = generateToken(user);
      res.json({ user: { id: user.id, email: user.email, username: user.username }, token });
    } catch (error: any) {
      if (error.message?.includes("unique")) {
        res.status(400).json({ error: "Email or username already exists" });
      } else {
        res.status(400).json({ error: error.message || "Signup failed" });
      }
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const data = loginUserSchema.parse(req.body);
      
      const [user] = await db.select().from(users).where(eq(users.email, data.email));
      if (!user) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      const isValid = await verifyPassword(data.password, user.password);
      if (!isValid) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      const token = generateToken(user);
      res.json({ 
        user: { 
          id: user.id, 
          email: user.email, 
          username: user.username,
          gamesPlayed: user.gamesPlayed,
          wins: user.wins
        }, 
        token 
      });
    } catch (error: any) {
      res.status(400).json({ error: error.message || "Login failed" });
    }
  });

  app.get("/api/auth/me", authenticateToken, async (req: AuthRequest, res) => {
    try {
      const [user] = await db.select().from(users).where(eq(users.id, req.user!.userId));
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      res.json({ 
        id: user.id, 
        email: user.email, 
        username: user.username,
        gamesPlayed: user.gamesPlayed,
        wins: user.wins
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Friends routes
  app.get("/api/friends", authenticateToken, async (req: AuthRequest, res) => {
    try {
      const userId = req.user!.userId;
      
      const friendsList = await db.select({
        id: users.id,
        username: users.username,
        email: users.email,
      })
      .from(friendships)
      .innerJoin(users, or(
        and(eq(friendships.user1Id, userId), eq(friendships.user2Id, users.id)),
        and(eq(friendships.user2Id, userId), eq(friendships.user1Id, users.id))
      ))
      .where(or(eq(friendships.user1Id, userId), eq(friendships.user2Id, userId)));

      const friendsWithStatus = friendsList.map(friend => ({
        ...friend,
        isOnline: onlineUsers.has(friend.id),
      }));

      res.json(friendsWithStatus);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/friend-requests", authenticateToken, async (req: AuthRequest, res) => {
    try {
      const userId = req.user!.userId;
      
      const requests = await db.select({
        id: friendRequests.id,
        senderId: friendRequests.senderId,
        receiverId: friendRequests.receiverId,
        status: friendRequests.status,
        senderUsername: users.username,
      })
      .from(friendRequests)
      .innerJoin(users, eq(friendRequests.senderId, users.id))
      .where(and(
        or(eq(friendRequests.senderId, userId), eq(friendRequests.receiverId, userId)),
        eq(friendRequests.status, "pending")
      ));

      res.json(requests.map(req => ({
        id: req.id,
        username: req.senderUsername,
        type: req.receiverId === userId ? "incoming" : "outgoing"
      })));
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/friends/search", authenticateToken, async (req: AuthRequest, res) => {
    try {
      const { query } = req.body;
      const userId = req.user!.userId;

      const results = await db.select({
        id: users.id,
        username: users.username,
        email: users.email,
      })
      .from(users)
      .where(and(
        or(
          sql`${users.username} ILIKE ${`%${query}%`}`,
          sql`${users.email} ILIKE ${`%${query}%`}`
        ),
        ne(users.id, userId)
      ))
      .limit(10);

      res.json(results);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/friends/request", authenticateToken, async (req: AuthRequest, res) => {
    try {
      const { receiverId } = req.body;
      const senderId = req.user!.userId;

      // Check if already friends or request exists
      const existing = await db.select()
        .from(friendRequests)
        .where(or(
          and(eq(friendRequests.senderId, senderId), eq(friendRequests.receiverId, receiverId)),
          and(eq(friendRequests.senderId, receiverId), eq(friendRequests.receiverId, senderId))
        ));

      if (existing.length > 0) {
        return res.status(400).json({ error: "Request already exists" });
      }

      const [request] = await db.insert(friendRequests).values({
        senderId,
        receiverId,
        status: "pending",
      }).returning();

      res.json(request);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/friends/accept/:requestId", authenticateToken, async (req: AuthRequest, res) => {
    try {
      const { requestId } = req.params;
      const userId = req.user!.userId;

      const [request] = await db.select()
        .from(friendRequests)
        .where(and(eq(friendRequests.id, requestId), eq(friendRequests.receiverId, userId)));

      if (!request) {
        return res.status(404).json({ error: "Request not found" });
      }

      await db.update(friendRequests)
        .set({ status: "accepted" })
        .where(eq(friendRequests.id, requestId));

      await db.insert(friendships).values({
        user1Id: request.senderId,
        user2Id: request.receiverId,
      });

      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/friends/reject/:requestId", authenticateToken, async (req: AuthRequest, res) => {
    try {
      const { requestId } = req.params;
      
      await db.update(friendRequests)
        .set({ status: "rejected" })
        .where(eq(friendRequests.id, requestId));

      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  const httpServer = createServer(app);
  const io = new SocketIOServer(httpServer, {
    cors: {
      origin: process.env.NODE_ENV === "production" 
        ? process.env.FRONTEND_URL 
        : "*",
      credentials: true,
    },
  });

  io.on("connection", (socket) => {
    console.log("Client connected:", socket.id);

    socket.on("user:online", (userId: string) => {
      onlineUsers.set(userId, socket.id);
      socketToUser.set(socket.id, userId);
      io.emit("user:status", { userId, isOnline: true });
    });

    socket.on("room:create", async ({ userId, isPrivate }) => {
      const roomCode = generateRoomCode();
      const roomId = `room_${roomCode}`;
      
      activeRooms.set(roomId, {
        players: new Map([[userId, { userId, username: "Player", isReady: false, isHost: true }]]),
        currentDrawer: null,
        currentWord: null,
        roundStartTime: null,
        roundNumber: 1,
        maxRounds: 3,
        scores: new Map([[userId, 0]]),
        hasGuessed: new Set(),
        strokes: [],
      });

      socket.join(roomId);
      socket.emit("room:created", { roomCode, roomId });
    });

    socket.on("room:join", ({ roomCode, userId, username }) => {
      const roomId = `room_${roomCode}`;
      const room = activeRooms.get(roomId);

      if (!room) {
        socket.emit("room:error", { message: "Room not found" });
        return;
      }

      room.players.set(userId, { userId, username, isReady: false, isHost: false });
      room.scores.set(userId, 0);
      socket.join(roomId);
      
      socket.emit("room:joined", { roomId, roomCode });
      
      io.to(roomId).emit("room:player-joined", { 
        players: Array.from(room.players.values()) 
      });
    });

    socket.on("room:ready", ({ roomId, userId }) => {
      const room = activeRooms.get(roomId);
      if (!room) return;

      const player = room.players.get(userId);
      if (player) {
        player.isReady = !player.isReady;
        io.to(roomId).emit("room:player-ready", { 
          players: Array.from(room.players.values()) 
        });
      }
    });

    socket.on("game:start", ({ roomId }) => {
      const room = activeRooms.get(roomId);
      if (!room) return;

      const playerIds = Array.from(room.players.keys());
      room.currentDrawer = playerIds[0];
      room.currentWord = getRandomWord();
      room.roundStartTime = Date.now();
      room.hasGuessed = new Set();
      room.strokes = [];

      io.to(roomId).emit("game:round-start", {
        drawerId: room.currentDrawer,
        wordLength: room.currentWord.length,
        roundNumber: room.roundNumber,
        timeLimit: 90,
      });

      io.to(onlineUsers.get(room.currentDrawer)!).emit("game:secret-word", {
        word: room.currentWord,
      });
    });

    socket.on("draw:stroke", ({ roomId, stroke }) => {
      const room = activeRooms.get(roomId);
      if (!room) return;
      
      room.strokes.push(stroke);
      socket.to(roomId).emit("draw:stroke", { stroke });
    });

    socket.on("draw:clear", ({ roomId }) => {
      const room = activeRooms.get(roomId);
      if (!room) return;
      
      room.strokes = [];
      socket.to(roomId).emit("draw:clear");
    });

    socket.on("chat:message", ({ roomId, userId, username, message }) => {
      const room = activeRooms.get(roomId);
      if (!room || !room.currentWord) return;

      const isCorrect = message.trim().toUpperCase() === room.currentWord && 
                       userId !== room.currentDrawer && 
                       !room.hasGuessed.has(userId);

      if (isCorrect) {
        const timeElapsed = Date.now() - room.roundStartTime!;
        const points = Math.max(10, 50 - Math.floor(timeElapsed / 1000));
        
        room.scores.set(userId, (room.scores.get(userId) || 0) + points);
        room.scores.set(room.currentDrawer!, (room.scores.get(room.currentDrawer!) || 0) + 10);
        room.hasGuessed.add(userId);

        io.to(roomId).emit("chat:message", { 
          id: Date.now().toString(),
          username, 
          text: message,
          isCorrect: true 
        });

        io.to(roomId).emit("game:correct-guess", { 
          userId, 
          username, 
          points,
          scores: Object.fromEntries(room.scores)
        });

        // End round if everyone guessed
        if (room.hasGuessed.size === room.players.size - 1) {
          endRound(roomId, room, io);
        }
      } else {
        io.to(roomId).emit("chat:message", { 
          id: Date.now().toString(),
          username, 
          text: message 
        });
      }
    });

    socket.on("disconnect", () => {
      const userId = socketToUser.get(socket.id);
      if (userId) {
        onlineUsers.delete(userId);
        socketToUser.delete(socket.id);
        io.emit("user:status", { userId, isOnline: false });
      }
    });
  });

  function endRound(roomId: string, room: any, io: SocketIOServer) {
    const scores = Object.fromEntries(room.scores);
    const winner = Array.from(room.scores.entries()).reduce((a, b) => (a as [string, number])[1] > (b as [string, number])[1] ? a : b) as [string, number];
    
    io.to(roomId).emit("game:round-end", {
      word: room.currentWord,
      winner: { userId: winner[0], points: winner[1] },
      scores,
    });

    room.roundNumber++;
    if (room.roundNumber > room.maxRounds) {
      io.to(roomId).emit("game:end", { scores });
      activeRooms.delete(roomId);
    } else {
      setTimeout(() => {
        const playerIds = Array.from(room.players.keys());
        const currentIndex = playerIds.indexOf(room.currentDrawer);
        room.currentDrawer = playerIds[(currentIndex + 1) % playerIds.length];
        room.currentWord = getRandomWord();
        room.roundStartTime = Date.now();
        room.hasGuessed = new Set();
        room.strokes = [];

        io.to(roomId).emit("game:round-start", {
          drawerId: room.currentDrawer,
          wordLength: room.currentWord.length,
          roundNumber: room.roundNumber,
          timeLimit: 90,
        });

        io.to(onlineUsers.get(room.currentDrawer)!).emit("game:secret-word", {
          word: room.currentWord,
        });
      }, 5000);
    }
  }

  return httpServer;
}
