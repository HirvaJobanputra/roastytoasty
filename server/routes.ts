import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get(api.foods.list.path, async (req, res) => {
    const foods = await storage.getFoods();
    res.json(foods);
  });

  app.post(api.foods.create.path, async (req, res) => {
    try {
      const input = api.foods.create.input.parse(req.body);
      const food = await storage.createFood(input);
      res.status(201).json(food);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Seed data function
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingFoods = await storage.getFoods();
  if (existingFoods.length === 0) {
    await storage.createFood({
      name: "Butter Chicken",
      clue: "Even Shahrukh would slide into this like Raj in *DDLJ*… creamy and dramatic!",
      roast: "Are you kidding me? You can’t handle the butter, bhai!",
      revealText: "Originating in Delhi, this dish is the King of Curries!"
    });
    await storage.createFood({
      name: "Gulab Jamun",
      clue: "This soft, round superstar melts hearts faster than Kajol in *Kuch Kuch Hota Hai*!",
      roast: "Bro, did you even taste sweetness in your life?",
      revealText: "These sweet dumplings are actually of Persian origin!"
    });
    await storage.createFood({
      name: "Samosa",
      clue: "Triangular, crispy, and hiding a potato secret inside. Every chai's best friend!",
      roast: "You call yourself a foodie? This is the most basic snack ever!",
      revealText: "The samosa traveled all the way from the Middle East to India!"
    });
    await storage.createFood({
      name: "Pani Puri",
      clue: "Small, crunchy, filled with spicy water. Eating this is a race against time and gravity!",
      roast: "Too spicy for you? Go eat some dahi-cheeni instead!",
      revealText: "Also known as Golgappa or Puchka, it's the ultimate street food test."
    });
  }
}
