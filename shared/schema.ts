import { pgTable, text, serial, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const foods = pgTable("foods", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  clue: text("clue").notNull(),
  roast: text("roast").notNull(),
  revealText: text("reveal_text").notNull(), // Fun fact or recipe tip
  imageUrl: text("image_url"),
});

export const insertFoodSchema = createInsertSchema(foods).omit({ id: true });

export type Food = typeof foods.$inferSelect;
export type InsertFood = z.infer<typeof insertFoodSchema>;
export type CreateFoodRequest = InsertFood;
export type FoodResponse = Food;
