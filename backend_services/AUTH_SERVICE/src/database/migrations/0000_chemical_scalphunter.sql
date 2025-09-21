CREATE TABLE "users" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text,
	"username" text NOT NULL,
	"email" text NOT NULL,
	"password" text DEFAULT 'null',
	"image" text,
	"oauth_id" text,
	"verified" boolean DEFAULT false,
	"rating" integer DEFAULT 50,
	CONSTRAINT "users_username_unique" UNIQUE("username"),
	CONSTRAINT "users_email_unique" UNIQUE("email")
);
