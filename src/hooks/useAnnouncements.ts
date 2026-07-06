import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { queryKeys } from '@/hooks/queryKeys';
import {
  createAnnouncement,
  getAnnouncements,
  type AnnouncementListParams,
  type CreateAnnouncementInput,
} from '@/services/announcement.service';

export function useAnnouncements(params: AnnouncementListParams = {}) {
  return useQuery({
    queryKey: queryKeys.announcements.list(params),
    queryFn: () => getAnnouncements(params),
    placeholderData: keepPreviousData,
  });
}

export function useCreateAnnouncement() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateAnnouncementInput) =>
      createAnnouncement(input),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.announcements.lists(),
      });
    },
  });
}