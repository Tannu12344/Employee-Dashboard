import announcementsSeed from '@/data/announcements.json';
import {
  apiRequest,
  paginate,
  ApiError,
  type PaginatedResult,
} from '@/services/api';
import type { Announcement, AnnouncementCategory } from '@/types';

let announcements: Announcement[] = announcementsSeed as Announcement[];

export interface AnnouncementListParams {
  search?: string;
  category?: AnnouncementCategory;
  page?: number;
  pageSize?: number;
}

export function getAnnouncements(
  params: AnnouncementListParams = {}
): Promise<PaginatedResult<Announcement>> {
  const {
    search = '',
    category,
    page = 1,
    pageSize = 10,
  } = params;

  return apiRequest(() => {
    let result = announcements;

    // Search
    if (search.trim()) {
      const query = search.toLowerCase();

      result = result.filter(
        (announcement) =>
          announcement.title.toLowerCase().includes(query) ||
          announcement.body.toLowerCase().includes(query) ||
          announcement.author.toLowerCase().includes(query)
      );
    }

    // Category Filter
    if (category) {
      result = result.filter(
        (announcement) => announcement.category === category
      );
    }

    // Pinned First, Latest Next
    result = [...result].sort((a, b) => {
      if (a.pinned !== b.pinned) {
        return a.pinned ? -1 : 1;
      }

      return a.publishedAt < b.publishedAt ? 1 : -1;
    });

    return paginate(result, page, pageSize);
  });
}

export function getAnnouncementById(
  id: string
): Promise<Announcement> {
  return apiRequest(() => {
    const announcement = announcements.find((a) => a.id === id);

    if (!announcement) {
      throw new ApiError(`Announcement ${id} not found`, 404);
    }

    return announcement;
  });
}

export type CreateAnnouncementInput = Omit<
  Announcement,
  'id' | 'publishedAt'
>;

export function createAnnouncement(
  input: CreateAnnouncementInput
): Promise<Announcement> {
  return apiRequest(() => {
    const newAnnouncement: Announcement = {
      ...input,
      id: `ann-${Date.now()}`,
      publishedAt: new Date().toISOString(),
    };

    announcements = [newAnnouncement, ...announcements];

    return newAnnouncement;
  });
}