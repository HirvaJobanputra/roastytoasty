import { db } from "./db";
import { foods, type InsertFood, type Food } from "@shared/schema";

export interface IStorage {
  getFoods(): Promise<Food[]>;
  createFood(food: InsertFood): Promise<Food>;
}

export class DatabaseStorage implements IStorage {
  async getFoods(): Promise<Food[]> {
    return await db.select().from(foods);
  }

  async createFood(insertFood: InsertFood): Promise<Food> {
    const [food] = await db.insert(foods).values(insertFood).returning();
    return food;
  }
}

export const storage = new DatabaseStorage();
