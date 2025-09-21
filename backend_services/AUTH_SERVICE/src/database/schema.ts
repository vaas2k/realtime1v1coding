import {
  pgTable,
  uuid,
  text,
  boolean,
  integer,
  timestamp,
  json,
  primaryKey,
} from "drizzle-orm/pg-core";

// ---------------------- USERS ----------------------
export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name"),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  password: text("password").default("null"),
  image: text("image"),
  oauthId: text("oauth_id"),
  verified: boolean("verified").default(false),
  rating: integer("rating").default(50),
});

export const userSessions = pgTable("user_sessions", {
  sessionID: uuid("session_id").defaultRandom().primaryKey(),
  userID: uuid("user_id").notNull().references(() => users.id),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
  expiresAt: timestamp("expires_at").notNull(),
  revoked: boolean("revoked").default(false),
});

