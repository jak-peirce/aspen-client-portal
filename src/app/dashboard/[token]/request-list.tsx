"use client";

import { useState } from "react";
import type { ChangeRequest } from "@/lib/types";

const STATUS_CONFIG: Record<
  string,
  { label: string; color: string; bg: string }
> = {
  submitted: {
    label: "Submitted",
    color: "text-blue-400",
    bg: "bg-blue-400/10 border-blue-400/20",
  },
  "in-progress": {
    label: "In Progress",
    color: "text-yellow-400",
    bg: "bg-yellow-400/10 border-yellow-400/20",
  },
  "preview-ready": {
    label: "Preview Ready",
    color: "text-purple-400",
    bg: "bg-purple-400/10 border-purple-400/20",
  },
  complete: {
    label: "Complete",
    color: "text-green-400",
    bg: "bg-green-400/10 border-green-400/20",
  },
};

const CHANGE_TYPE_LABELS: Record<string, string> = {
  "text-update": "Text Update",
  "new-team-member": "New Team Member",
  "image-asset-swap": "Image / Asset Swap",
  "new-section": "New Section",
  "bug-fix": "Bug Fix",
  other: "Other",
};

function StatusBadge({ status }: { status: string }) {
  const config = STATUS_CONFIG[status] ?? STATUS_CONFIG.submitted;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${config.bg} ${config.color}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {config.label}
    </span>
  );
}

function RequestCard({ request }: { request: ChangeRequest }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="rounded-xl border border-card-border bg-card overflow-hidden transition-colors hover:border-card-border/80">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full px-6 py-4 flex items-center justify-between text-left"
      >
        <div className="flex-1 min-w-0 mr-4">
          <div className="flex items-center gap-3 mb-1">
            <span className="text-sm font-medium">
              {CHANGE_TYPE_LABELS[request.changeType] ?? request.changeType}
            </span>
            {request.priority === "urgent" && (
              <span className="inline-flex items-center rounded-full bg-danger/10 border border-danger/20 px-2 py-0.5 text-xs font-medium text-danger">
                Urgent
              </span>
            )}
          </div>
          <p className="text-sm text-muted truncate">{request.description}</p>
        </div>
        <div className="flex items-center gap-4 shrink-0">
          <StatusBadge status={request.status} />
          <svg
            className={`w-4 h-4 text-muted transition-transform ${
              expanded ? "rotate-180" : ""
            }`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19.5 8.25l-7.5 7.5-7.5-7.5"
            />
          </svg>
        </div>
      </button>

      {expanded && (
        <div className="animate-slide-down border-t border-card-border px-6 py-4 space-y-4">
          <div>
            <h4 className="text-xs font-medium text-muted uppercase tracking-wide mb-1">
              Description
            </h4>
            <p className="text-sm whitespace-pre-wrap">{request.description}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="text-xs font-medium text-muted uppercase tracking-wide mb-1">
                Contact
              </h4>
              <p className="text-sm">{request.contactEmail}</p>
            </div>
            <div>
              <h4 className="text-xs font-medium text-muted uppercase tracking-wide mb-1">
                Submitted
              </h4>
              <p className="text-sm">
                {new Date(request.createdAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                  hour: "numeric",
                  minute: "2-digit",
                })}
              </p>
            </div>
          </div>

          {request.attachments.length > 0 && (
            <div>
              <h4 className="text-xs font-medium text-muted uppercase tracking-wide mb-2">
                Attachments ({request.attachments.length})
              </h4>
              <div className="space-y-1">
                {request.attachments.map((att) => (
                  <a
                    key={att.id}
                    href={att.path}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-accent hover:underline"
                  >
                    <svg
                      className="w-4 h-4 shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M18.375 12.739l-7.693 7.693a4.5 4.5 0 01-6.364-6.364l10.94-10.94A3 3 0 1119.5 7.372L8.552 18.32m.009-.01l-.01.01m5.699-9.941l-7.81 7.81a1.5 1.5 0 002.112 2.13"
                      />
                    </svg>
                    {att.originalName}
                  </a>
                ))}
              </div>
            </div>
          )}

          {request.previewUrl && (
            <div>
              <h4 className="text-xs font-medium text-muted uppercase tracking-wide mb-1">
                Preview
              </h4>
              <a
                href={request.previewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-accent hover:underline"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                  />
                </svg>
                View Preview
              </a>
            </div>
          )}

          <div className="text-xs text-muted">
            ID: {request.id}
          </div>
        </div>
      )}
    </div>
  );
}

export default function RequestList({
  initialRequests,
}: {
  initialRequests: ChangeRequest[];
}) {
  if (initialRequests.length === 0) {
    return (
      <div className="rounded-xl border border-card-border bg-card p-12 text-center">
        <svg
          className="w-12 h-12 mx-auto mb-4 text-muted/40"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
          />
        </svg>
        <h3 className="font-medium mb-1">No requests yet</h3>
        <p className="text-sm text-muted">
          Submit your first change request to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {initialRequests.map((request) => (
        <RequestCard key={request.id} request={request} />
      ))}
    </div>
  );
}
