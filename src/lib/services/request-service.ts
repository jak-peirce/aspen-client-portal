import { v4 as uuidv4 } from "uuid";
import { clientRepository, requestRepository } from "@/lib/data";
import { fileStorage } from "@/lib/storage";
import {
  type ChangeRequest,
  ChangeType,
  Priority,
  RequestStatus,
} from "@/lib/types";

interface CreateRequestInput {
  token: string;
  changeType: string;
  description: string;
  priority: string;
  contactEmail: string;
  files: File[];
}

export async function validateClient(token: string) {
  return clientRepository.getByToken(token);
}

export async function createRequest(
  input: CreateRequestInput
): Promise<ChangeRequest> {
  const client = await clientRepository.getByToken(input.token);
  if (!client) {
    throw new Error("Invalid client token");
  }

  const id = uuidv4();
  const now = new Date().toISOString();

  const attachments = await Promise.all(
    input.files.map((file) => fileStorage.save(id, file))
  );

  const request: ChangeRequest = {
    id,
    clientToken: input.token,
    changeType: input.changeType as ChangeType,
    description: input.description,
    priority: input.priority as Priority,
    contactEmail: input.contactEmail,
    attachments,
    status: RequestStatus.Submitted,
    createdAt: now,
    updatedAt: now,
  };

  return requestRepository.create(request);
}

export async function getClientRequests(token: string) {
  const client = await clientRepository.getByToken(token);
  if (!client) {
    throw new Error("Invalid client token");
  }
  return requestRepository.getByToken(token);
}

export async function getRequestDetail(token: string, id: string) {
  const client = await clientRepository.getByToken(token);
  if (!client) {
    throw new Error("Invalid client token");
  }
  return requestRepository.getById(token, id);
}
