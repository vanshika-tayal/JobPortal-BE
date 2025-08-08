import { DataSource } from "typeorm";
import dotenv from "dotenv";
import { Job } from "../entities/Job";

dotenv.config();

export const AppDataSource = new DataSource({
	type: "postgres",
	host: process.env.DB_HOST || "localhost",
	port: parseInt(process.env.DB_PORT || "5432"),
	username: process.env.DB_USERNAME || "postgres",
	password: process.env.DB_PASSWORD,
	database: process.env.DB_NAME || "JobPortal",
	synchronize: true,
	logging: true,
	entities: [Job],
	migrations: [],
	subscribers: [],
});
