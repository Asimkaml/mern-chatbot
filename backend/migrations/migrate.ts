import mongoose from "mongoose";
import { Types } from "mongoose";
import "dotenv/config";

import renameNameToUsername
    from "./001_rename-name-to-username.js";

const migrations = [
    renameNameToUsername
];

async function migrate() {
    try {
        if (!process.env.MONGODB_URI) {
            throw new Error("MONGODB_URI is not configured");
        }

        await mongoose.connect(process.env.MONGODB_URI);

        console.log("Connected to MongoDB");

        const db = mongoose.connection.db;

        const migrationHistory = db.collection(
            "schema_migrations"
        );

        for (const migration of migrations) {

            // Check migration history.
            const alreadyExecuted =
                await migrationHistory.findOne({
                    _id: migration.id
                });

            if (alreadyExecuted) {
                console.log(
                    `Skipping: ${migration.id} already executed`
                );

                continue;
            }

            console.log(`Running: ${migration.id}`);

             // Execute migration.
            const result = await migration.up(db);

            // Record successful migration.
            await migrationHistory.insertOne({
                _id: migration.id,
                description: migration.description,
                executedAt: new Date(),
                result
            });

            console.log(
                `Completed: ${migration.id}`,
                result
            );
        }

        console.log("All migrations completed");

    } catch (error) {
        console.error("Migration failed:", error);
        process.exitCode = 1;

    } finally {
        await mongoose.disconnect();
    }
}

migrate();
