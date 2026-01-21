
import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
  

export const users = pgTable("users", {
  id: text("id").primaryKey(),
  email: text("email").notNull().unique(),
  name: text("name"),
  imageUrl: text("image_url"), 
  createdAt: timestamp("created_at", {mode: "date"}).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", {mode: "date"}).notNull().defaultNow(),
});

export const products = pgTable("products", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  imageUrl: text("image_url").notNull(),
   userId: uuid("user_id")
    .notNull()
    .references(() => users.id, {onDelete: "cascade"}),
  createdAt: timestamp("created_at", {mode: "date"}).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", {mode: "date"}).notNull().defaultNow(),
});

export const comments = pgTable("comments", {
  id: uuid("id").defaultRandom().primaryKey(),
  content: text("content").notNull(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, {onDelete: "cascade"}),
  productId: uuid("product_id")
    .notNull()
    .references(() => users.id, {onDelete: "cascade"}),
  createdAt: timestamp("created_at", {mode: "date"}).notNull().defaultNow(),
});

export const userRelations = relations(users, ({ many }) => ({
  products: many(products),
  comments: many(comments),
}));


export const productRelations = relations(products, ({ one, many }) => ({
  comments: many(comments),
  user: one(users, { fields: [products.userId], references: [users.id], }),
}));


export const commentRelations = relations(comments, ({ one }) => ({
  user: one(users, {fields: [comments.userId],references: [users.id],}),
  product: one(products, {fields: [comments.productId],references: [products.id],}),
}));


export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferSelect;

export type Product = typeof products.$inferSelect;
export type NewProduct = typeof products.$inferSelect;;

export type Comment = typeof comments.$inferSelect;
export type NewComment = typeof comments.$inferSelect;

