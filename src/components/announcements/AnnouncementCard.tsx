import { Calendar, Pin, Sparkles } from "lucide-react";

import { Badge } from "@/components/atoms/Badge";
import { Button } from "@/components/atoms/Button";
import {
  Card,
  CardContent,
  CardFooter,
} from "@/components/atoms/Card";

import type { Announcement } from "@/types";

interface AnnouncementCardProps {
  announcement: Announcement;
  onReadMore: (announcement: Announcement) => void;
  onSummarize: (announcement: Announcement) => void;
}

function getCategoryVariant(
  category: Announcement["category"]
):
  | "default"
  | "success"
  | "warning"
  | "danger"
  | "accent" {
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

export function AnnouncementCard({
  announcement,
  onReadMore,
  onSummarize,
}: AnnouncementCardProps) {
  return (
    <Card className="transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
      <CardContent className="space-y-4 p-5">
        <div className="flex items-center justify-between">
          {announcement.pinned ? (
            <Badge variant="accent">
              <Pin size={12} className="mr-1" />
              Pinned
            </Badge>
          ) : (
            <div />
          )}

          <Badge variant={getCategoryVariant(announcement.category)}>
            {announcement.category}
          </Badge>
        </div>

        <div>
          <h3 className="text-lg font-semibold">
            {announcement.title}
          </h3>

          <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
            <span>{announcement.author}</span>

            <span>•</span>

            <Calendar size={14} />

            <span>
              {new Date(
                announcement.publishedAt
              ).toLocaleDateString()}
            </span>
          </div>
        </div>

        <p className="line-clamp-3 text-sm text-muted-foreground">
          {announcement.body}
        </p>
      </CardContent>

      <CardFooter className="justify-between">
        <Button
          variant="outline"
          onClick={() => onReadMore(announcement)}
        >
          Read More
        </Button>

        <Button
          leftIcon={<Sparkles size={16} />}
          onClick={() => onSummarize(announcement)}
        >
          Summarize
        </Button>
      </CardFooter>
    </Card>
  );
}