CREATE TABLE "leaderboard_entries" (
	"region" text NOT NULL,
	"puuid" text NOT NULL,
	"position" integer NOT NULL,
	"tier" text NOT NULL,
	"lp" integer DEFAULT 0 NOT NULL,
	"snapshot_at" timestamp with time zone NOT NULL,
	CONSTRAINT "leaderboard_entries_region_puuid_pk" PRIMARY KEY("region","puuid")
);
--> statement-breakpoint
CREATE TABLE "leaderboard_snapshots" (
	"region" text PRIMARY KEY NOT NULL,
	"snapshot_at" timestamp with time zone DEFAULT now() NOT NULL,
	"entry_count" integer DEFAULT 0 NOT NULL,
	"named_count" integer DEFAULT 0 NOT NULL,
	"partial" boolean DEFAULT false NOT NULL,
	"last_error" text,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "riot_accounts" (
	"puuid" text PRIMARY KEY NOT NULL,
	"game_name" text,
	"tag_line" text,
	"status" text DEFAULT 'ok' NOT NULL,
	"checked_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "leaderboard_entries_region_position_idx" ON "leaderboard_entries" USING btree ("region","position");