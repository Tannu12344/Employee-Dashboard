import { Sparkles, Calendar, CheckCircle2, Clock, X } from "lucide-react";

import { Button } from "@/components/atoms/Button";
import { Card } from "@/components/atoms/Card";

import type { AnnouncementSummary } from "@/services/ai";

interface SummaryModalProps {
  open: boolean;
  summary: AnnouncementSummary | null;
  loading: boolean;
  onClose: () => void;
}

export function SummaryModal({
  open,
  summary,
  loading,
  onClose,
}: SummaryModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <Card className="w-full max-w-2xl bg-surface">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border p-5">
          <div className="flex items-center gap-2">
            <Sparkles className="text-primary" size={20} />
            <h2 className="text-xl font-semibold">
              AI Announcement Summary
            </h2>
          </div>

          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
          >
            <X size={18} />
          </Button>
        </div>

        {/* Body */}

        <div className="space-y-6 p-6">
          {loading ? (
            <div className="py-16 text-center text-muted-foreground">
              Generating AI summary...
            </div>
          ) : summary ? (
            <>
              <section>
                <h3 className="mb-3 flex items-center gap-2 font-semibold">
                  <Sparkles size={18} />
                  Summary
                </h3>

                <p className="leading-7 text-muted-foreground">
                  {summary.summary}
                </p>
              </section>

              <section>
                <h3 className="mb-3 flex items-center gap-2 font-semibold">
                  <CheckCircle2 size={18} />
                  Key Action Items
                </h3>

                <ul className="list-disc space-y-2 pl-5">
                  {summary.actionItems.map((item, index) => (
                    <li key={index}>
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h3 className="mb-3 flex items-center gap-2 font-semibold">
                  <Calendar size={18} />
                  Important Dates
                </h3>

                <ul className="list-disc space-y-2 pl-5">
                  {summary.importantDates.map((date, index) => (
                    <li key={index}>
                      {date}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="flex items-center gap-2 rounded-lg border border-border bg-background p-4">
                <Clock size={18} />
                <span className="font-medium">
                  Estimated Reading Time:
                </span>

                <span>{summary.readingTime}</span>
              </section>
            </>
          ) : (
            <div className="py-12 text-center text-muted-foreground">
              No summary available.
            </div>
          )}
        </div>

        {/* Footer */}

        <div className="flex justify-end border-t border-border p-5">
          <Button
            variant="primary"
            onClick={onClose}
          >
            Close
          </Button>
        </div>
      </Card>
    </div>
  );
}