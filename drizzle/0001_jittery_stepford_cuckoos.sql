CREATE TABLE `assignments` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`availability_id` integer NOT NULL,
	`person_name` text NOT NULL,
	`assigned_date` text NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `assignments_availability_idx` ON `assignments` (`availability_id`);