import fs from "fs/promises";
import path from "path";
import type { Client, ClientConfig, IClientRepository } from "@/lib/types";

const CONFIG_PATH = path.join(process.cwd(), "config", "clients.json");

export class JsonClientRepository implements IClientRepository {
  private async readConfig(): Promise<ClientConfig> {
    const data = await fs.readFile(CONFIG_PATH, "utf-8");
    return JSON.parse(data) as ClientConfig;
  }

  async getByToken(token: string): Promise<Client | null> {
    const config = await this.readConfig();
    return config.clients.find((c) => c.token === token && c.active) ?? null;
  }

  async getAll(): Promise<Client[]> {
    const config = await this.readConfig();
    return config.clients.filter((c) => c.active);
  }
}
