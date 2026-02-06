import Link from "next/link";
import { notFound } from "next/navigation";
import { clientRepository } from "@/lib/data";
import RequestForm from "./request-form";

export default async function RequestPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const client = await clientRepository.getByToken(token);

  if (!client) {
    notFound();
  }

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
            href={`/dashboard/${token}`}
            className="text-sm text-muted hover:text-foreground transition-colors"
          >
            View Dashboard
          </Link>
        </div>
      </header>

      <main className="flex-1 max-w-2xl mx-auto px-6 py-12 w-full">
        <div className="animate-fade-in">
          <div className="mb-8">
            <p className="text-sm text-accent mb-1">Welcome, {client.name}</p>
            <h1 className="text-2xl font-bold">Submit a Change Request</h1>
            <p className="text-muted mt-2">
              Describe the changes you need and we&apos;ll get started right away.
            </p>
          </div>

          <RequestForm token={token} clientEmail={client.email} />
        </div>
      </main>
    </div>
  );
}
