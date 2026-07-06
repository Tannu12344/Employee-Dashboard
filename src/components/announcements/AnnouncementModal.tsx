import { X, Calendar, Pin, User } from "lucide-react";

import { Badge } from "@/components/atoms/Badge";
import { Button } from "@/components/atoms/Button";
import { Card } from "@/components/atoms/Card";

import type { Announcement } from "@/types";

interface AnnouncementModalProps {
  open: boolean;
  announcement: Announcement | null;
  onClose: () => void;
}

function getCategoryVariant(
  category: Announcement["category"]
): "default" | "success" | "warning" | "danger" | "accent" {
  switch (category) {
    case "event":
      return "accent";
    case "policy":
      return "warning";
    case "urgent":
      return "danger";
    case "celebration":
      return "success";
    default:
      return "default";
  }
}

export function AnnouncementModal({
  open,
  announcement,
  onClose,
}: AnnouncementModalProps) {
  if (!open || !announcement) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <Card className="w-full max-w-3xl bg-surface">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border p-5">
          <h2 className="text-xl font-semibold">
            Announcement
          </h2>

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

          <div className="flex flex-wrap items-center gap-2">

            {announcement.pinned && (
              <Badge variant="accent">
                <Pin size={12} className="mr-1" />
                Pinned
              </Badge>
            )}

            <Badge
              variant={getCategoryVariant(
                announcement.category
              )}
            >
              {announcement.category}
            </Badge>

          </div>

          <div>

            <h3 className="text-2xl font-semibold">
              {announcement.title}
            </h3>

            <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">

              <div className="flex items-center gap-2">
                <User size={16} />
                {announcement.author}
              </div>

              <div className="flex items-center gap-2">
                <Calendar size={16} />
                {new Date(
                  announcement.publishedAt
                ).toLocaleDateString()}
              </div>

            </div>

          </div>

          <div className="rounded-lg border border-border bg-background p-5 leading-7">
            {announcement.body}
          </div>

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