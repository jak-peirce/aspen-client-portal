export enum RequestStatus {
  Submitted = "submitted",
  InProgress = "in-progress",
  PreviewReady = "preview-ready",
  Complete = "complete",
}

export enum ChangeType {
  TextUpdate = "text-update",
  NewTeamMember = "new-team-member",
  ImageAssetSwap = "image-asset-swap",
  NewSection = "new-section",
  BugFix = "bug-fix",
  Other = "other",
}

export enum Priority {
  Normal = "normal",
  Urgent = "urgent",
}

export interface Client {
  token: string;
  name: string;
  email: string;
  repo: string;
  active: boolean;
}

export interface ClientConfig {
  clients: Client[];
}

export interface Attachment {
  id: string;
  filename: string;
  originalName: string;
  mimeType: string;
  size: number;
  path: string;
}

export interface ChangeRequest {
  id: string;
  clientToken: string;
  changeType: ChangeType;
  description: string;
  priority: Priority;
  contactEmail: string;
  attachments: Attachment[];
  status: RequestStatus;
  previewUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface RequestsStore {
  requests: ChangeRequest[];
}

// Data access interface - implement this for JSON, Supabase, etc.
export interface IRequestRepository {
  getByToken(token: string): Promise<ChangeRequest[]>;
  getById(token: string, id: string): Promise<ChangeRequest | null>;
  create(request: ChangeRequest): Promise<ChangeRequest>;
  update(id: string, data: Partial<ChangeRequest>): Promise<ChangeRequest | null>;
}

export interface IClientRepository {
  getByToken(token: string): Promise<Client | null>;
  getAll(): Promise<Client[]>;
}

// Storage interface - implement for local filesystem, S3, Supabase Storage, etc.
export interface IFileStorage {
  save(requestId: string, file: File): Promise<Attachment>;
  getUrl(attachment: Attachment): string;
  delete(attachment: Attachment): Promise<void>;
}
