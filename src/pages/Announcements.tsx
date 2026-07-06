import { useMemo, useState } from "react";

import { AnnouncementCard } from "@/components/announcements/AnnouncementCard";
import { AnnouncementModal } from "@/components/announcements/AnnouncementModal";
import { AnnouncementToolbar } from "@/components/announcements/AnnouncementToolbar";
import { SummaryModal } from "@/components/announcements/SummaryModal";

import { useAnnouncements } from "@/hooks/useAnnouncements";

import {
  summarizeAnnouncement,
  type AnnouncementSummary,
} from "@/services/ai";

import type { Announcement, AnnouncementCategory } from "@/types";

export function Announcements() {
  const [search, setSearch] = useState("");
  const [category, setCategory] =
    useState<AnnouncementCategory | "">("");

  const [selectedAnnouncement, setSelectedAnnouncement] =
    useState<Announcement | null>(null);

  const [modalOpen, setModalOpen] = useState(false);

  const [summaryOpen, setSummaryOpen] = useState(false);
  const [summaryLoading, setSummaryLoading] =
    useState(false);

  const [summary, setSummary] =
    useState<AnnouncementSummary | null>(null);

  const announcementQuery = useAnnouncements({
    search,
    category: category || undefined,
    page: 1,
    pageSize: 50,
  });

  const announcements = useMemo(
    () => announcementQuery.data?.data ?? [],
    [announcementQuery.data]
  );

  const handleReadMore = (
    announcement: Announcement
  ) => {
    setSelectedAnnouncement(announcement);
    setModalOpen(true);
  };

  const handleSummarize = async (
    announcement: Announcement
  ) => {
    setSummaryOpen(true);
    setSummaryLoading(true);

    try {
      const result = await summarizeAnnouncement(
        announcement
      );

      setSummary(result);
    } catch (error) {
      console.error(error);
    } finally {
      setSummaryLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          Company Announcements
        </h1>

        <p className="mt-1 text-sm text-muted-foreground">
          Stay updated with the latest company
          news, policies, events and important
          notices.
        </p>
      </div>

      <AnnouncementToolbar
        search={search}
        category={category}
        onSearchChange={setSearch}
        onCategoryChange={setCategory}
      />

      {announcementQuery.isLoading ? (
        <div className="py-16 text-center text-muted-foreground">
          Loading announcements...
        </div>
      ) : announcements.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border p-12 text-center text-muted-foreground">
          No announcements found.
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          {announcements.map((announcement) => (
            <AnnouncementCard
              key={announcement.id}
              announcement={announcement}
              onReadMore={handleReadMore}
              onSummarize={handleSummarize}
            />
          ))}
        </div>
      )}

      <AnnouncementModal
        open={modalOpen}
        announcement={selectedAnnouncement}
        onClose={() => {
          setModalOpen(false);
          setSelectedAnnouncement(null);
        }}
      />

      <SummaryModal
        open={summaryOpen}
        summary={summary}
        loading={summaryLoading}
        onClose={() => {
          setSummaryOpen(false);
          setSummary(null);
        }}
      />
    </div>
  );
}