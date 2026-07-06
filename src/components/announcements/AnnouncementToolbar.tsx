import { Search } from "lucide-react";

import { Input } from "@/components/atoms/Input";
import { Select } from "@/components/atoms/Select";

import type { AnnouncementCategory } from "@/types";

interface AnnouncementToolbarProps {
  search: string;
  category: AnnouncementCategory | "";

  onSearchChange: (value: string) => void;
  onCategoryChange: (value: AnnouncementCategory | "") => void;
}

export function AnnouncementToolbar({
  search,
  category,
  onSearchChange,
  onCategoryChange,
}: AnnouncementToolbarProps) {
  return (
    <div className="flex flex-col gap-4 rounded-lg border border-border bg-surface p-4 md:flex-row md:items-end">
      <Input
        label="Search"
        placeholder="Search announcements..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        leftIcon={<Search size={16} />}
        wrapperClassName="flex-1"
      />

      <Select
        label="Category"
        value={category}
        onChange={(e) =>
          onCategoryChange(e.target.value as AnnouncementCategory | "")
        }
        wrapperClassName="w-full md:w-60"
        options={[
          { label: "All Categories", value: "" },
          { label: "General", value: "general" },
          { label: "Policy", value: "policy" },
          { label: "Event", value: "event" },
          { label: "Urgent", value: "urgent" },
          { label: "Celebration", value: "celebration" },
        ]}
      />
    </div>
  );
}