import { JsonClientRepository } from "./client-repository";
import { JsonRequestRepository } from "./request-repository";

// Singleton instances - swap these implementations when migrating to Supabase
export const clientRepository = new JsonClientRepository();
export const requestRepository = new JsonRequestRepository();
