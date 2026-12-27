"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Clock,
  Filter,
  Calendar,
  Eye,
  PlusCircle,
  X,
  RotateCcw,
  CheckCircle2,
  Building2,
  MapPin,
  CalendarDays,
  Users,
} from "lucide-react";
import { RequestorTopbar } from "../navigation/requestor-topbar";
import { CustomSelect } from "../../shared/custom-select";

export interface ActiveServiceRequestRecord {
  id: string;
  title: string;
  state: string;
  city: string;
  bidStartDate: string;
  bidEndDate: string;
  bidCount: number;
  status: "Active" | "Pending Review";
  industry?: string;
  description?: string;
}

export const INITIAL_REQUESTS: ActiveServiceRequestRecord[] = [
  {
    id: "2897398",
    title: "Norfolk Guard Services",
    state: "New Jersey",
    city: "Edison",
    bidStartDate: "05/10/2026",
    bidEndDate: "07/10/2026",
    bidCount: 11,
    status: "Active",
    industry: "Security Guard Services",
    description: "24/7 armed and unarmed patrol for commercial industrial complex.",
  },
  {
    id: "4719204",
    title: "Commercial Maintenance & HVAC",
    state: "New Jersey",
    city: "Paramus",
    bidStartDate: "05/12/2026",
    bidEndDate: "07/15/2026",
    bidCount: 10,
    status: "Active",
    industry: "Facility Management & Maintenance",
    description: "Preventative quarterly HVAC inspection and on-call facility repairs.",
  },
  {
    id: "6384912",
    title: "Biotech Laboratory Access Control",
    state: "New York",
    city: "Manhattan",
    bidStartDate: "05/15/2026",
    bidEndDate: "08/01/2026",
    bidCount: 8,
    status: "Active",
    industry: "Access Control & Gate Automation",
    description: "Biometric security installation and badge reader maintenance.",
  },
  {
    id: "8152047",
    title: "Maritime Cargo & Yard Patrol",
    state: "Pennsylvania",
    city: "Philadelphia",
    bidStartDate: "05/18/2026",
    bidEndDate: "08/05/2026",
    bidCount: 14,
    status: "Active",
    industry: "Logistics & Freight Supervision",
    description: "Port container yard supervision and freight escort services.",
  },
  {
    id: "3946185",
    title: "Janitorial & Deep Sanitization",
    state: "Massachusetts",
    city: "Boston",
    bidStartDate: "05/20/2026",
    bidEndDate: "08/10/2026",
    bidCount: 6,
    status: "Active",
    industry: "Cleaning & Janitorial Services",
    description: "After-hours commercial office sanitization and green waste disposal.",
  },
  {
    id: "5620839",
    title: "Armed Courier & Logistics Escort",
    state: "Virginia",
    city: "Norfolk",
    bidStartDate: "05/22/2026",
    bidEndDate: "08/15/2026",
    bidCount: 9,
    status: "Active",
    industry: "Security Guard Services",
    description: "High-value transit security and vault surveillance checks.",
  },
  {
    id: "7491326",
    title: "Corporate Headquarters Front Desk",
    state: "New York",
    city: "White Plains",
    bidStartDate: "05/25/2026",
    bidEndDate: "08/20/2026",
    bidCount: 12,
    status: "Active",
    industry: "Commercial Facility Patrol",
    description: "Visitor screening, digital badging, and lobby concierge security.",
  },
];

type SortKey =
  | "id"
  | "title"
  | "state"
  | "city"
  | "bidStartDate"
  | "bidEndDate"
  | "bidCount";

export function ActiveServiceRequestsView() {
  const [requests] = useState<ActiveServiceRequestRecord[]>(INITIAL_REQUESTS);

  // Filters State
  const [filters, setFilters] = useState({
    id: "",
    title: "",
    state: "",
    city: "",
    bidStartDate: "",
    bidEndDate: "",
  });

  // Sorting & Pagination State
  const [sortKey, setSortKey] = useState<SortKey>("id");
  const [sortAsc, setSortAsc] = useState<boolean>(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc(!sortAsc);
    } else {
      setSortKey(key);
      setSortAsc(true);
    }
  };

  const handleFilterChange = (key: keyof typeof filters, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setFilters({
      id: "",
      title: "",
      state: "",
      city: "",
      bidStartDate: "",
      bidEndDate: "",
    });
    setCurrentPage(1);
  };

  const isFiltered = Object.values(filters).some((val) => val.trim() !== "");

  // Filtered and Sorted Records
  const filteredData = useMemo(() => {
    return requests.filter((item) => {
      if (
        filters.id &&
        !item.id.toLowerCase().includes(filters.id.trim().toLowerCase())
      ) {
        return false;
      }
      if (
        filters.title &&
        !item.title.toLowerCase().includes(filters.title.trim().toLowerCase())
      ) {
        return false;
      }
      if (
        filters.state &&
        !item.state.toLowerCase().includes(filters.state.trim().toLowerCase())
      ) {
        return false;
      }
      if (
        filters.city &&
        !item.city.toLowerCase().includes(filters.city.trim().toLowerCase())
      ) {
        return false;
      }
      if (
        filters.bidStartDate &&
        !item.bidStartDate.includes(filters.bidStartDate.trim())
      ) {
        return false;
      }
      if (
        filters.bidEndDate &&
        !item.bidEndDate.includes(filters.bidEndDate.trim())
      ) {
        return false;
      }
      return true;
    });
  }, [requests, filters]);

  const sortedData = useMemo(() => {
    return [...filteredData].sort((a, b) => {
      const valA = a[sortKey];
      const valB = b[sortKey];

      if (typeof valA === "number" && typeof valB === "number") {
        return sortAsc ? valA - valB : valB - valA;
      }

      const strA = String(valA).toLowerCase();
      const strB = String(valB).toLowerCase();

      if (strA < strB) return sortAsc ? -1 : 1;
      if (strA > strB) return sortAsc ? 1 : -1;
      return 0;
    });
  }, [filteredData, sortKey, sortAsc]);

  const totalPages = Math.max(1, Math.ceil(sortedData.length / pageSize));
  const currentRecords = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return sortedData.slice(start, start + pageSize);
  }, [sortedData, currentPage, pageSize]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#e1e4e5] via-[#f2f3f2] to-[#d8dcde] flex flex-col font-sans">
      {/* Top Navigation Bar with Interlocking Domino Tabs */}
      <RequestorTopbar userName="John Semenduyev" avatarLetter="J" />

      {/* Main Brushed Silver Shell Canvas */}
      <main className="flex-1 px-3 sm:px-4 py-4 w-full">
        <div className="maximal-shell p-3 sm:p-5 w-full space-y-5">
 

          {/* Table Container Card */}
          <section className="profile-panel !p-0 overflow-hidden shadow-md">
            <div className="maximal-tablewrap border-0 rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[860px]">
                  <thead className="maximal-thead">
                    <tr className="select-none">
                      {/* 1. Request ID */}
                      <th className="w-[125px]">
                        <div className="th-title">
                          <span>Request ID</span>
                          <button
                            type="button"
                            onClick={() => handleSort("id")}
                            className="sort"
                            title="Sort by Request ID"
                          >
                            {sortKey === "id" ? (sortAsc ? "↑" : "↓") : "↕"}
                          </button>
                        </div>
                        <div className="filter-wrap">
                          <input
                            type="text"
                            placeholder="Search"
                            aria-label="Filter by Request ID"
                            value={filters.id}
                            onChange={(e) =>
                              handleFilterChange("id", e.target.value)
                            }
                          />
                        </div>
                      </th>

                      {/* 2. Request Title */}
                      <th className="min-w-[200px]">
                        <div className="th-title">
                          <span>Request Title</span>
                          <button
                            type="button"
                            onClick={() => handleSort("title")}
                            className="sort"
                            title="Sort by Request Title"
                          >
                            {sortKey === "title" ? (sortAsc ? "↑" : "↓") : "↕"}
                          </button>
                        </div>
                        <div className="filter-wrap">
                          <input
                            type="text"
                            placeholder="Search"
                            aria-label="Filter by Request Title"
                            value={filters.title}
                            onChange={(e) =>
                              handleFilterChange("title", e.target.value)
                            }
                          />
                        </div>
                      </th>

                      {/* 3. State */}
                      <th className="w-[140px]">
                        <div className="th-title">
                          <span>State</span>
                          <button
                            type="button"
                            onClick={() => handleSort("state")}
                            className="sort"
                            title="Sort by State"
                          >
                            {sortKey === "state" ? (sortAsc ? "↑" : "↓") : "↕"}
                          </button>
                        </div>
                        <div className="filter-wrap">
                          <input
                            type="text"
                            placeholder="Search"
                            aria-label="Filter by State"
                            value={filters.state}
                            onChange={(e) =>
                              handleFilterChange("state", e.target.value)
                            }
                          />
                        </div>
                      </th>

                      {/* 4. City */}
                      <th className="w-[140px]">
                        <div className="th-title">
                          <span>City</span>
                          <button
                            type="button"
                            onClick={() => handleSort("city")}
                            className="sort"
                            title="Sort by City"
                          >
                            {sortKey === "city" ? (sortAsc ? "↑" : "↓") : "↕"}
                          </button>
                        </div>
                        <div className="filter-wrap">
                          <input
                            type="text"
                            placeholder="Search"
                            aria-label="Filter by City"
                            value={filters.city}
                            onChange={(e) =>
                              handleFilterChange("city", e.target.value)
                            }
                          />
                        </div>
                      </th>

                      {/* 5. Bid Start Date */}
                      <th className="w-[145px]">
                        <div className="th-title">
                          <span>Bid Start Date</span>
                          <button
                            type="button"
                            onClick={() => handleSort("bidStartDate")}
                            className="sort"
                            title="Sort by Bid Start Date"
                          >
                            {sortKey === "bidStartDate"
                              ? sortAsc
                                ? "↑"
                                : "↓"
                              : "↕"}
                          </button>
                        </div>
                        <div className="filter-wrap">
                          <input
                            type="text"
                            placeholder="Search"
                            aria-label="Filter by Bid Start Date"
                            value={filters.bidStartDate}
                            onChange={(e) =>
                              handleFilterChange("bidStartDate", e.target.value)
                            }
                          />
                        </div>
                      </th>

                      {/* 6. Bid End Date */}
                      <th className="w-[145px]">
                        <div className="th-title">
                          <span>Bid End Date</span>
                          <button
                            type="button"
                            onClick={() => handleSort("bidEndDate")}
                            className="sort"
                            title="Sort by Bid End Date"
                          >
                            {sortKey === "bidEndDate"
                              ? sortAsc
                                ? "↑"
                                : "↓"
                              : "↕"}
                          </button>
                        </div>
                        <div className="filter-wrap">
                          <input
                            type="text"
                            placeholder="Search"
                            aria-label="Filter by Bid End Date"
                            value={filters.bidEndDate}
                            onChange={(e) =>
                              handleFilterChange("bidEndDate", e.target.value)
                            }
                          />
                        </div>
                      </th>

                      {/* 7. Bid Count */}
                      <th className="w-[105px] text-center">
                        <div className="th-title justify-center">
                          <span>Bid Count</span>
                          <button
                            type="button"
                            onClick={() => handleSort("bidCount")}
                            className="sort"
                            title="Sort by Bid Count"
                          >
                            {sortKey === "bidCount"
                              ? sortAsc
                                ? "↑"
                                : "↓"
                              : "↕"}
                          </button>
                        </div>
                        {/* Empty filter slot for visual alignment */}
                        <div className="h-[25.27px]" />
                      </th>

                      {/* 8. Actions */}
                      <th className="actions-header w-[90px] text-center">
                        <div className="th-title justify-center">
                          <span>Actions</span>
                        </div>
                        <div className="h-[25.27px]" />
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {currentRecords.length > 0 ? (
                      currentRecords.map((item) => (
                        <tr
                          key={item.id}
                          className="hover:bg-[#ebf3f7] transition-colors"
                        >
                          {/* Request ID (Navigates to Request Posting / Description) */}
                          <td>
                            <Link
                              href={`/requestor/requests/${item.id}/view`}
                              scroll={true}
                              className="ba-id-link underline cursor-pointer"
                              title={`View Request Posting ${item.id}`}
                            >
                              {item.id}
                            </Link>
                          </td>

                          {/* Request Title */}
                          <td className="font-semibold text-[#1e3444]">
                            {item.title}
                          </td>

                          {/* State */}
                          <td className="text-[#324b5c]">{item.state}</td>

                          {/* City */}
                          <td className="text-[#324b5c]">{item.city}</td>

                          {/* Bid Start Date */}
                          <td className="whitespace-nowrap">
                            {item.bidStartDate}
                          </td>

                          {/* Bid End Date */}
                          <td className="whitespace-nowrap">
                            {item.bidEndDate}
                          </td>

                          {/* Bid Count */}
                          <td className="text-center">
                            <span className="inline-flex items-center justify-center min-w-[28px] h-6 px-2 rounded-full font-bold text-xs bg-[#e8f7ee] text-[#117a3f] border border-[#a4e6be] shadow-xs">
                              {item.bidCount}
                            </span>
                          </td>

                          {/* Actions */}
                          <td className="text-center">
                            <div className="flex items-center justify-center">
                              <Link
                                href={`/requestor/requests/${item.id}`}
                                scroll={true}
                                className="maximal-btn-action-icon"
                                title="View Request Details & Proposals"
                                aria-label="View Request Details"
                              >
                                <Eye className="w-3.5 h-3.5" />
                              </Link>
                            </div>
                          </td>
                        </tr>

                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan={8}
                          className="py-12 text-center text-[#6e8594]"
                        >
                          <div className="max-w-xs mx-auto space-y-2">
                            <p className="font-semibold text-sm text-[#314a5b]">
                              No matching service requests found
                            </p>
                            <p className="text-xs text-[#6e8594]">
                              Try adjusting or clearing your search filters to find what you are looking for.
                            </p>
                            {isFiltered && (
                              <button
                                type="button"
                                onClick={handleResetFilters}
                                className="maximal-btn-secondary mt-2 px-3 py-1.5 text-xs font-semibold"
                              >
                                Clear All Filters
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Maximal Segmented Pagination Footer matching Bidder section */}
              <div className="maximal-table-footer flex-none px-4 py-3.5 bg-gradient-to-r from-[#f8fafb] to-[#edf2f5] border-t border-[#d8e2e7] text-xs text-[#5f707b]">
                <div>
                  Showing{" "}
                  <span className="font-bold text-[#1f384a]">
                    {sortedData.length === 0 ? 0 : (currentPage - 1) * pageSize + 1}
                  </span>{" "}
                  to{" "}
                  <span className="font-bold text-[#1f384a]">
                    {Math.min(currentPage * pageSize, sortedData.length)}
                  </span>{" "}
                  of{" "}
                  <span className="font-bold text-[#1f384a]">
                    {sortedData.length}
                  </span>{" "}
                  records
                </div>

                <div className="page-navigation" aria-label="Pagination">
                  <button
                    type="button"
                    onClick={() => setCurrentPage(1)}
                    disabled={currentPage === 1}
                    className="pager-arrow"
                    title="First Page"
                    aria-label="First Page"
                  >
                    «
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="pager-arrow"
                    title="Previous Page"
                    aria-label="Previous Page"
                  >
                    ‹
                  </button>

                  <span className="page-number-list">
                    {(() => {
                      const start = Math.max(1, Math.min(currentPage - 2, totalPages - 4));
                      const end = Math.min(totalPages, start + 4);
                      const pages: number[] = [];
                      for (let i = start; i <= end; i++) {
                        pages.push(i);
                      }
                      return pages.map((num) => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setCurrentPage(num)}
                          className={`page-number ${currentPage === num ? "current" : ""}`}
                          aria-current={currentPage === num ? "page" : undefined}
                          aria-label={`Page ${num}`}
                        >
                          {num}
                        </button>
                      ));
                    })()}
                  </span>

                  <button
                    type="button"
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="pager-arrow"
                    title="Next Page"
                    aria-label="Next Page"
                  >
                    ›
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrentPage(totalPages)}
                    disabled={currentPage === totalPages}
                    className="pager-arrow"
                    title="Last Page"
                    aria-label="Last Page"
                  >
                    »
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <CustomSelect
                    variant="pager"
                    placement="top"
                    ariaLabel="Rows per page"
                    value={String(pageSize)}
                    onChange={(val) => {
                      setPageSize(Number(val));
                      setCurrentPage(1);
                    }}
                    options={[
                      { value: "5", label: "5" },
                      { value: "10", label: "10" },
                      { value: "20", label: "20" },
                    ]}
                  />
                  <span>per page</span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

