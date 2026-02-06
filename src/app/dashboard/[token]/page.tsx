import Link from "next/link";
import { notFound } from "next/navigation";
import { clientRepository, requestRepository } from "@/lib/data";
import RequestList from "./request-list";

export default async function DashboardPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const client = await clientRepository.getByToken(token);

  if (!client) {
    notFound();
  }

  const requests = await requestRepository.getByToken(token);

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-card-border">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <svg
              className="w-6 h-6 text-accent"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 22V12" />
              <path d="M12 12L8 8" />
              <path d="M12 12L16 8" />
              <path d="M12 8L9 5" />
              <path d="M12 8L15 5" />
              <path d="M12 5L10 2" />
              <path d="M12 5L14 2" />
            </svg>
            <span className="font-semibold text-lg">Aspen Labs</span>
          </Link>
          <Link
            href={`/request/${token}`}
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-background transition-colors hover:bg-accent-hover"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            New Request
          </Link>
        </div>
      </header>

      <main className="flex-1 max-w-4xl mx-auto px-6 py-12 w-full">
        <div className="animate-fade-in">
          <div className="mb-8">
            <p className="text-sm text-accent mb-1">{client.name}</p>
            <h1 className="text-2xl font-bold">Your Requests</h1>
            <p className="text-muted mt-2">
              Track the status of all your change requests.
            </p>
          </div>

          <RequestList initialRequests={requests} />
        </div>
      </main>
    </div>
  );
}
