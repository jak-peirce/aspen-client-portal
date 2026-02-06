import fs from "fs/promises";
import path from "path";
import type {
  ChangeRequest,
  IRequestRepository,
  RequestsStore,
} from "@/lib/types";

const DATA_PATH = path.join(process.cwd(), "data", "requests.json");

export class JsonRequestRepository implements IRequestRepository {
  private async readStore(): Promise<RequestsStore> {
    try {
      const data = await fs.readFile(DATA_PATH, "utf-8");
      return JSON.parse(data) as RequestsStore;
    } catch {
      return { requests: [] };
    }
  }

  private async writeStore(store: RequestsStore): Promise<void> {
    await fs.mkdir(path.dirname(DATA_PATH), { recursive: true });
    await fs.writeFile(DATA_PATH, JSON.stringify(store, null, 2), "utf-8");
  }

  async getByToken(token: string): Promise<ChangeRequest[]> {
    const store = await this.readStore();
    return store.requests
      .filter((r) => r.clientToken === token)
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
  }

  async getById(token: string, id: string): Promise<ChangeRequest | null> {
    const store = await this.readStore();
    return (
      store.requests.find(
        (r) => r.id === id && r.clientToken === token
      ) ?? null
    );
  }

  async create(request: ChangeRequest): Promise<ChangeRequest> {
    const store = await this.readStore();
    store.requests.push(request);
    await this.writeStore(store);
    return request;
  }

  async update(
    id: string,
    data: Partial<ChangeRequest>
  ): Promise<ChangeRequest | null> {
    const store = await this.readStore();
    const index = store.requests.findIndex((r) => r.id === id);
    if (index === -1) return null;
    store.requests[index] = { ...store.requests[index], ...data };
    await this.writeStore(store);
    return store.requests[index];
  }
}
