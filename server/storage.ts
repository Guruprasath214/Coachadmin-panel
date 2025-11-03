import { type User, type InsertUser, type Coach, type InsertCoach } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getAllCoaches(): Promise<Coach[]>;
  getCoach(id: string): Promise<Coach | undefined>;
  createCoach(coach: InsertCoach): Promise<Coach>;
  updateCoach(id: string, coach: InsertCoach): Promise<Coach | undefined>;
  deleteCoach(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private coaches: Map<string, Coach>;

  constructor() {
    this.users = new Map();
    this.coaches = new Map();
    this.seedInitialData();
  }

  private seedInitialData() {
    const initialCoaches: Coach[] = [
      {
        id: randomUUID(),
        name: "Sarah Johnson",
        email: "sarah.j@example.com",
        category: "Fitness",
        rating: 5,
        status: "active",
        createdAt: new Date("2024-01-15"),
      },
      {
        id: randomUUID(),
        name: "Michael Chen",
        email: "m.chen@example.com",
        category: "Yoga",
        rating: 4,
        status: "active",
        createdAt: new Date("2024-02-10"),
      },
      {
        id: randomUUID(),
        name: "Priya Sharma",
        email: "priya.s@example.com",
        category: "Cricket",
        rating: 5,
        status: "inactive",
        createdAt: new Date("2024-01-20"),
      },
      {
        id: randomUUID(),
        name: "James Wilson",
        email: "james.w@example.com",
        category: "Tennis",
        rating: 4,
        status: "active",
        createdAt: new Date("2024-03-05"),
      },
      {
        id: randomUUID(),
        name: "Emma Davis",
        email: "emma.d@example.com",
        category: "Swimming",
        rating: 5,
        status: "active",
        createdAt: new Date("2024-02-28"),
      },
    ];

    initialCoaches.forEach((coach) => {
      this.coaches.set(coach.id, coach);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getAllCoaches(): Promise<Coach[]> {
    return Array.from(this.coaches.values());
  }

  async getCoach(id: string): Promise<Coach | undefined> {
    return this.coaches.get(id);
  }

  async createCoach(insertCoach: InsertCoach): Promise<Coach> {
    const id = randomUUID();
    const coach: Coach = {
      ...insertCoach,
      id,
      createdAt: new Date(),
    };
    this.coaches.set(id, coach);
    return coach;
  }

  async updateCoach(id: string, insertCoach: InsertCoach): Promise<Coach | undefined> {
    const existingCoach = this.coaches.get(id);
    if (!existingCoach) {
      return undefined;
    }

    const updatedCoach: Coach = {
      ...existingCoach,
      ...insertCoach,
    };
    this.coaches.set(id, updatedCoach);
    return updatedCoach;
  }

  async deleteCoach(id: string): Promise<boolean> {
    return this.coaches.delete(id);
  }
}

export const storage = new MemStorage();
