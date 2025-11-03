import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertCoachSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // GET /api/coaches - Get all coaches
  app.get("/api/coaches", async (_req, res) => {
    try {
      const coaches = await storage.getAllCoaches();
      res.json(coaches);
    } catch (error) {
      console.error("Error fetching coaches:", error);
      res.status(500).json({ error: "Failed to fetch coaches" });
    }
  });

  // GET /api/coaches/:id - Get a single coach
  app.get("/api/coaches/:id", async (req, res) => {
    try {
      const coach = await storage.getCoach(req.params.id);
      if (!coach) {
        return res.status(404).json({ error: "Coach not found" });
      }
      res.json(coach);
    } catch (error) {
      console.error("Error fetching coach:", error);
      res.status(500).json({ error: "Failed to fetch coach" });
    }
  });

  // POST /api/coaches - Create a new coach
  app.post("/api/coaches", async (req, res) => {
    try {
      const result = insertCoachSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ 
          error: "Invalid coach data", 
          details: result.error.errors 
        });
      }

      const coach = await storage.createCoach(result.data);
      res.status(201).json(coach);
    } catch (error) {
      console.error("Error creating coach:", error);
      res.status(500).json({ error: "Failed to create coach" });
    }
  });

  // PUT /api/coaches/:id - Update a coach
  app.put("/api/coaches/:id", async (req, res) => {
    try {
      const result = insertCoachSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ 
          error: "Invalid coach data", 
          details: result.error.errors 
        });
      }

      const coach = await storage.updateCoach(req.params.id, result.data);
      if (!coach) {
        return res.status(404).json({ error: "Coach not found" });
      }
      res.json(coach);
    } catch (error) {
      console.error("Error updating coach:", error);
      res.status(500).json({ error: "Failed to update coach" });
    }
  });

  // DELETE /api/coaches/:id - Delete a coach
  app.delete("/api/coaches/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteCoach(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Coach not found" });
      }
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting coach:", error);
      res.status(500).json({ error: "Failed to delete coach" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
