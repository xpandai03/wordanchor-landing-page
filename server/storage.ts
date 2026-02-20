import { db } from "./db";
import { dummy } from "@shared/schema";

export interface IStorage {
  getDummy(): Promise<any>;
}

export class DatabaseStorage implements IStorage {
  async getDummy(): Promise<any> {
    return { status: "ok" };
  }
}

export const storage = new DatabaseStorage();