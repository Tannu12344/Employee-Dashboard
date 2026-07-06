import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/atoms/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/atoms/Card';
import {
  EMPTY_LEAVE_FILTERS,
  LeaveBalanceCards,
  LeaveDetailModal,
  LeaveFiltersBar,
  LeaveHistoryTable,
  LeaveRequestModal,
} from '@/components/leave';
import type { LeaveFilters } from '@/components/leave/LeaveFiltersBar';
import { PageHeader } from '@/components/molecules/PageHeader';
import type { LeaveRequest } from '@/types';

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.25, ease: 'easeOut' } },
};

export function Leave() {
  const [isRequestModalOpen, setRequestModalOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<LeaveRequest | null>(null);
  const [filters, setFilters] = useState<LeaveFilters>(EMPTY_LEAVE_FILTERS);
  const [page, setPage] = useState(1);

  const handleFiltersChange = (next: LeaveFilters) => {
    setFilters(next);
    setPage(1);
  };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <motion.div variants={item}>
        <PageHeader
          title="Leave"
          description="Track your balance, request time off, and follow approvals."
          actions={
            <Button leftIcon={<Plus size={16} />} onClick={() => setRequestModalOpen(true)}>
              Apply for leave
            </Button>
          }
        />
      </motion.div>

      <motion.div variants={item}>
        <LeaveBalanceCards />
      </motion.div>

      <motion.div variants={item}>
        <Card>
          <CardHeader>
            <CardTitle>History</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <LeaveFiltersBar filters={filters} onChange={handleFiltersChange} />
            <LeaveHistoryTable
              filters={filters}
              page={page}
              onPageChange={setPage}
              onSelectRequest={setSelectedRequest}
            />
          </CardContent>
        </Card>
      </motion.div>

      <LeaveRequestModal
        isOpen={isRequestModalOpen}
        onClose={() => setRequestModalOpen(false)}
      />

      <LeaveDetailModal request={selectedRequest} onClose={() => setSelectedRequest(null)} />
    </motion.div>
  );
}
