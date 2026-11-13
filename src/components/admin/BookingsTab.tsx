import React, { useState } from 'react';
import {
  Search,
  Download,
  Trash2,
  Calendar,
  Phone,
  Mail,
  Building2,
} from 'lucide-react';
import { MeetingBooking } from '../../types';

interface BookingsTabProps {
  bookings: MeetingBooking[];
  onUpdateStatus: (id: string, status: MeetingBooking['status']) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

export const BookingsTab: React.FC<BookingsTabProps> = ({
  bookings,
  onUpdateStatus,
  onDelete,
}) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | MeetingBooking['status']>('All');

  const filtered = bookings.filter((b) => {
    const matchesStatus = statusFilter === 'All' || b.status === statusFilter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      b.fullName.toLowerCase().includes(q) ||
      b.email.toLowerCase().includes(q) ||
      b.department.toLowerCase().includes(q) ||
      b.id.toLowerCase().includes(q) ||
      (b.companyName || '').toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const handleExportCsv = () => {
    const headers = [
      'ID',
      'Source',
      'Client Name',
      'Email',
      'Phone',
      'Company',
      'Department',
      'Subject',
      'Preferred Date',
      'Preferred Time',
      'Status',
      'Created At',
      'Message',
    ];
    const rows = filtered.map((b) =>
      [
        b.id,
        b.source || 'Call/Meeting',
        b.fullName,
        b.email,
        b.phone,
        b.companyName || '',
        b.department,
        b.subject,
        b.preferredDate,
        b.preferredTime,
        b.status,
        b.createdAt,
        (b.message || '').replace(/\n/g, ' '),
      ]
        .map((v) => `"${String(v).replace(/"/g, '""')}"`)
        .join(',')
    );

    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.setAttribute('download', `srs-bookings-${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="space-y-6">
      {/* Header & Filters */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-neutral-200">
        <div>
          <h2 className="text-lg font-extrabold text-[#121212]">
            Booked Calls, Meetings & Inquiries ({bookings.length})
          </h2>
          <p className="text-xs text-[#717171]">
            All submissions from Book a Call, Book a Meeting, and Contact Us appear here in real time.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search client, division, ref..."
              className="pl-9 pr-4 py-2 rounded-full border border-neutral-200 text-xs bg-neutral-50 focus:bg-white focus:outline-none focus:border-[#121212]"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'All' | MeetingBooking['status'])}
            className="px-4 py-2 rounded-full border border-neutral-200 text-xs font-bold bg-white cursor-pointer focus:outline-none focus:border-[#121212]"
          >
            <option value="All">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
          </select>

          <button
            type="button"
            onClick={handleExportCsv}
            className="px-4 py-2 rounded-full bg-[#121212] hover:bg-black/85 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Bookings List */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-neutral-200 p-12 text-center space-y-2">
          <p className="text-sm font-bold text-[#121212]">No matching bookings or inquiries found</p>
          <p className="text-xs text-[#717171]">
            Try clearing your filters or submit a test call from the live website.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((booking) => (
            <div
              key={booking.id}
              className="bg-white rounded-2xl border border-neutral-200 p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
            >
              <div className="space-y-2 flex-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-[11px] font-bold text-[#121212] bg-neutral-100 px-2.5 py-0.5 rounded-md">
                    {booking.id}
                  </span>
                  <span className="text-xs font-extrabold text-[#121212]">
                    {booking.fullName}
                  </span>
                  {booking.companyName && (
                    <span className="text-xs text-[#717171] flex items-center gap-1">
                      <Building2 className="w-3 h-3" /> {booking.companyName}
                    </span>
                  )}
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#CBCEED]/70 text-[#121212]">
                    {booking.source || 'Booking'}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-[#717171]">
                  <span className="font-semibold text-[#121212]">{booking.department}</span>
                  <span className="flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5" /> {booking.email}
                  </span>
                  <span className="flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5" /> {booking.phone}
                  </span>
                  <span className="flex items-center gap-1 tabular-nums">
                    <Calendar className="w-3.5 h-3.5" /> {booking.preferredDate} ·{' '}
                    {booking.preferredTime}
                  </span>
                </div>

                <p className="text-xs text-[#121212] bg-neutral-50 px-3.5 py-2 rounded-xl border border-neutral-100">
                  <strong>{booking.subject}</strong>
                  {booking.message ? ` — ${booking.message}` : ''}
                </p>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <select
                  value={booking.status}
                  onChange={(e) =>
                    onUpdateStatus(booking.id, e.target.value as MeetingBooking['status'])
                  }
                  className="px-3.5 py-2 rounded-full border border-neutral-200 text-xs font-bold bg-white cursor-pointer focus:outline-none focus:border-[#121212]"
                >
                  <option value="Pending">Pending</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>

                <button
                  type="button"
                  onClick={() => onDelete(booking.id)}
                  className="p-2 rounded-full border border-neutral-200 hover:border-rose-500 hover:text-rose-600 text-[#717171] cursor-pointer transition-colors"
                  title="Delete Entry"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
