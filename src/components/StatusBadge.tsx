import React from 'react';
import type { HealthStatus } from '../data/labData';

interface StatusBadgeProps {
  status: HealthStatus;
  label?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, label }) => {
  const styles: Record<HealthStatus, string> = {
    Normal: 'bg-[#DCFCE7] text-[#16A34A] border-[#BBF7D0]',
    Baik: 'bg-[#DCFCE7] text-[#16A34A] border-[#BBF7D0]',
    Peringatan: 'bg-[#FEF3C7] text-[#B45309] border-[#FDE68A]',
    Kritis: 'bg-[#FEE2E2] text-[#DC2626] border-[#FECACA]',
  };

  const dotColors: Record<HealthStatus, string> = {
    Normal: 'bg-[#16A34A]',
    Baik: 'bg-[#16A34A]',
    Peringatan: 'bg-[#F59E0B]',
    Kritis: 'bg-[#DC2626]',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${styles[status]}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dotColors[status]}`} />
      <span>{label || status}</span>
    </span>
  );
};
