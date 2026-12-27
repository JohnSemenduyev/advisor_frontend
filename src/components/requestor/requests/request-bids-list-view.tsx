"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FileText,
  ArrowLeft,
  MessageSquare,
  Star,
} from "lucide-react";
import { RequestorTopbar } from "../navigation/requestor-topbar";
import { CustomSelect } from "../../shared/custom-select";
import { ChatSlideDrawer } from "../../bidder/messages/chat-slide-drawer";
import { Conversation, ChatMessage } from "../../bidder/messages/messages-types";
import {
  getRequestData,
  RequestBidItem,
  RequestBidMessage,
} from "./bids-data";

interface RequestBidsListViewProps {
  requestId: string;
}

type SortField =
  | "company"
  | "rating"
  | "officeLocation"
  | "contactName"
  | "contactRating"
  | "bidPrice";

function renderRatingStars(value: number, label: string) {
  return (
    <div
      className="flex items-center justify-center gap-0.5"
      title={`${value} / 5 ${label}`}
    >
      {Array.from({ length: 5 }).map((_, idx) => (
        <Star
          key={idx}
          className={`w-3.5 h-3.5 ${
            idx < value
              ? "fill-[#f59e0b] text-[#f59e0b]"
              : "text-[#d1d5db]"
          }`}
        />
      ))}
    </div>
  );
}

export function RequestBidsListView({ requestId }: RequestBidsListViewProps) {
  const router = useRouter();
  const requestData = useMemo(() => getRequestData(requestId), [requestId]);

  // Selected bidder for slide-out chat drawer
  const [selectedBidderId, setSelectedBidderId] = useState<string | null>(null);
  const [isChatOpen, setIsChatOpen] = useState(false);

  // Sorting, filtering & pagination state
  const [sortField, setSortField] = useState<SortField | null>(null);
  const [sortAsc, setSortAsc] = useState<boolean>(true);
  const [filters, setFilters] = useState({
    company: "",
    officeLocation: "",
    contactName: "",
    bidPrice: "",
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Chat state per bidder: Map of bidderId -> RequestBidMessage[]
  const [bidderConversations, setBidderConversations] = useState<
    Record<string, RequestBidMessage[]>
  >(() => {
    const initialMap: Record<string, RequestBidMessage[]> = {};
    requestData.bids.forEach((bid) => {
      initialMap[bid.id] = [...bid.messages];
    });
    return initialMap;
  });

  const [chatInput, setChatInput] = useState<string>("");
  const chatScrollRef = useRef<HTMLDivElement>(null);

  // Guarantee window stays at top on navigation
  useEffect(() => {
    if (typeof window !== "undefined") {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
      }
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      const timer = setTimeout(() => {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [requestId]);

  // Scroll internal chat container when messages change
  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [bidderConversations, selectedBidderId]);

  // Handle column filtering
  const handleFilterChange = (field: keyof typeof filters, value: string) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
    setCurrentPage(1);
  };

  // Handle column sorting
  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortAsc((prev) => !prev);
    } else {
      setSortField(field);
      setSortAsc(true);
    }
    setCurrentPage(1);
  };

  const filteredBids = useMemo(() => {
    return requestData.bids.filter((bid) => {
      if (
        filters.company &&
        !bid.company.toLowerCase().includes(filters.company.trim().toLowerCase())
      ) {
        return false;
      }
      if (
        filters.officeLocation &&
        !bid.officeLocation
          .toLowerCase()
          .includes(filters.officeLocation.trim().toLowerCase())
      ) {
        return false;
      }
      if (
        filters.contactName &&
        !bid.contactName
          .toLowerCase()
          .includes(filters.contactName.trim().toLowerCase())
      ) {
        return false;
      }
      if (
        filters.bidPrice &&
        !bid.bidPriceFormatted
          .toLowerCase()
          .includes(filters.bidPrice.trim().toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [requestData.bids, filters]);

  const sortedBids = useMemo(() => {
    const list = [...filteredBids];
    if (!sortField) return list;

    return list.sort((a, b) => {
      if (sortField === "rating") {
        const rA = a.rating ?? 4;
        const rB = b.rating ?? 4;
        return sortAsc ? rA - rB : rB - rA;
      }

      if (sortField === "contactRating") {
        const cA = a.contactRating ?? 4;
        const cB = b.contactRating ?? 4;
        return sortAsc ? cA - cB : cB - cA;
      }

      const valA: string | number = a[sortField];
      const valB: string | number = b[sortField];

      if (typeof valA === "string") {
        const cmp = valA.localeCompare(valB as string);
        return sortAsc ? cmp : -cmp;
      } else {
        return sortAsc ? (valA as number) - (valB as number) : (valB as number) - (valA as number);
      }
    });
  }, [filteredBids, sortField, sortAsc]);

  const totalPages = Math.max(1, Math.ceil(sortedBids.length / pageSize));
  const currentRecords = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return sortedBids.slice(start, start + pageSize);
  }, [sortedBids, currentPage, pageSize]);

  const selectedBidder = useMemo(() => {
    if (!selectedBidderId) return null;
    return requestData.bids.find((b) => b.id === selectedBidderId) || null;
  }, [requestData.bids, selectedBidderId]);

  const activeConversation: Conversation | null = useMemo(() => {
    if (!selectedBidder) return null;
    const msgs = bidderConversations[selectedBidder.id] || [];
    const mappedMsgs: ChatMessage[] = msgs.map((m) => ({
      id: m.id,
      sender: m.sender,
      isMe: !m.isBidder,
      timestamp: m.timestamp,
      text: [m.greeting, m.body, m.signOff].filter(Boolean).join("\n\n"),
    }));
    return {
      id: selectedBidder.id,
      name: selectedBidder.contactName,
      title: "Bidder Representative",
      companyName: selectedBidder.company,
      serviceRequest: requestData.requestTitle,
      serviceRequestId: requestData.requestId,
      hasNewMessages: false,
      messages: mappedMsgs,
    };
  }, [selectedBidder, bidderConversations, requestData]);

  const handleOpenChat = (bidId: string) => {
    setSelectedBidderId(bidId);
    setIsChatOpen(true);
  };

  const handlePrevChat = () => {
    if (!sortedBids.length) return;
    const idx = sortedBids.findIndex((b) => b.id === selectedBidderId);
    const prevIdx = (idx - 1 + sortedBids.length) % sortedBids.length;
    setSelectedBidderId(sortedBids[prevIdx].id);
  };

  const handleNextChat = () => {
    if (!sortedBids.length) return;
    const idx = sortedBids.findIndex((b) => b.id === selectedBidderId);
    const nextIdx = (idx + 1) % sortedBids.length;
    setSelectedBidderId(sortedBids[nextIdx].id);
  };

  const handleSendMessage = (conversationId: string, text: string) => {
    const bidder = requestData.bids.find((b) => b.id === conversationId);
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    const newMsg: RequestBidMessage = {
      id: `msg-${Date.now()}`,
      sender: "John",
      isBidder: false,
      greeting: `Hello ${bidder?.contactName.split(" ")[0] || "Vendor"},`,
      body: text,
      signOff: "Best regards,\nJohn Semenduyev",
      timestamp: timeStr,
    };

    setBidderConversations((prev) => ({
      ...prev,
      [conversationId]: [...(prev[conversationId] || []), newMsg],
    }));
  };

  const handleCloseChat = () => {
    setIsChatOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#e1e4e5] via-[#f2f3f2] to-[#d8dcde] flex flex-col font-sans">
      {/* Top Navigation Bar with Interlocking Raised Tabs */}
      <RequestorTopbar userName="John Semenduyev" avatarLetter="J" />

      {/* Main Brushed Silver Shell Canvas */}
      <main className="flex-1 px-3 sm:px-4 py-4 w-full">
        <div className="maximal-shell p-3 sm:p-5 w-full space-y-4 sm:space-y-5">
          {/* Top Strip matching Bidder Proposal header */}
          <div className="ba-project-back-strip">
            <Link
              href="/requestor/requests"
              title="Back to Active Requests"
              aria-label="Back to Active Requests"
              className="ba-back-icon-btn"
            >
              <ArrowLeft className="w-4 h-4 text-[#344d5c]" strokeWidth={2} />
            </Link>

            <div className="ba-proposal-title-pill" role="heading" aria-level={1}>
              <FileText className="w-3.5 h-3.5 flex-none" strokeWidth={1.8} />
              <span className="whitespace-nowrap flex-none">
                Request ID {requestData.requestId}
              </span>
              <span className="ba-proposal-title-divider" aria-hidden="true" />
              <span className="truncate">{requestData.requestTitle}</span>
            </div>
          </div>

          {/* Submitted Bids Table (Full Width) */}
          <div className="space-y-4">
            <section className="profile-panel !p-0 overflow-hidden shadow-md">
                <div className="maximal-tablewrap border-0 rounded-xl overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[760px]">
                      <thead className="maximal-thead">
                        <tr className="select-none">
                          {/* Company */}
                          <th>
                            <div className="th-title">
                              <span>Company</span>
                              <button
                                type="button"
                                onClick={() => handleSort("company")}
                                className="sort"
                                title="Sort by Company"
                              >
                                {sortField === "company" ? (sortAsc ? "↑" : "↓") : "↕"}
                              </button>
                            </div>
                            <div className="filter-wrap">
                              <input
                                type="text"
                                placeholder="Search"
                                aria-label="Filter by Company"
                                value={filters.company}
                                onChange={(e) => handleFilterChange("company", e.target.value)}
                              />
                            </div>
                          </th>

                          {/* Company Rating */}
                          <th className="w-[130px] text-center">
                            <div className="th-title justify-center">
                              <span>Company Rating</span>
                              <button
                                type="button"
                                onClick={() => handleSort("rating")}
                                className="sort"
                                title="Sort by Company Rating"
                              >
                                {sortField === "rating" ? (sortAsc ? "↑" : "↓") : "↕"}
                              </button>
                            </div>
                            <div className="h-[25.27px]" />
                          </th>

                          {/* Office Location */}
                          <th>
                            <div className="th-title">
                              <span>Office Location</span>
                              <button
                                type="button"
                                onClick={() => handleSort("officeLocation")}
                                className="sort"
                                title="Sort by Office Location"
                              >
                                {sortField === "officeLocation" ? (sortAsc ? "↑" : "↓") : "↕"}
                              </button>
                            </div>
                            <div className="filter-wrap">
                              <input
                                type="text"
                                placeholder="Search"
                                aria-label="Filter by Office Location"
                                value={filters.officeLocation}
                                onChange={(e) => handleFilterChange("officeLocation", e.target.value)}
                              />
                            </div>
                          </th>

                          {/* Contact Name */}
                          <th>
                            <div className="th-title">
                              <span>Contact Name</span>
                              <button
                                type="button"
                                onClick={() => handleSort("contactName")}
                                className="sort"
                                title="Sort by Contact Name"
                              >
                                {sortField === "contactName" ? (sortAsc ? "↑" : "↓") : "↕"}
                              </button>
                            </div>
                            <div className="filter-wrap">
                              <input
                                type="text"
                                placeholder="Search"
                                aria-label="Filter by Contact Name"
                                value={filters.contactName}
                                onChange={(e) => handleFilterChange("contactName", e.target.value)}
                              />
                            </div>
                          </th>

                          {/* Contact Rating */}
                          <th className="w-[130px] text-center">
                            <div className="th-title justify-center">
                              <span>Contact Rating</span>
                              <button
                                type="button"
                                onClick={() => handleSort("contactRating")}
                                className="sort"
                                title="Sort by Contact Rating"
                              >
                                {sortField === "contactRating" ? (sortAsc ? "↑" : "↓") : "↕"}
                              </button>
                            </div>
                            <div className="h-[25.27px]" />
                          </th>

                          {/* Bid Price */}
                          <th className="w-[140px]">
                            <div className="th-title">
                              <span>Bid Price</span>
                              <button
                                type="button"
                                onClick={() => handleSort("bidPrice")}
                                className="sort"
                                title="Sort by Bid Price"
                              >
                                {sortField === "bidPrice" ? (sortAsc ? "↑" : "↓") : "↕"}
                              </button>
                            </div>
                            <div className="filter-wrap">
                              <input
                                type="text"
                                placeholder="Search"
                                aria-label="Filter by Bid Price"
                                value={filters.bidPrice}
                                onChange={(e) => handleFilterChange("bidPrice", e.target.value)}
                              />
                            </div>
                          </th>

                          {/* View Bid */}
                          <th className="w-[100px] text-center">
                            <div className="th-title justify-center">
                              <span>View Bid</span>
                            </div>
                            <div className="h-[25.27px]" />
                          </th>

                          {/* Message Bidder */}
                          <th className="actions-header w-[130px] text-center">
                            <div className="th-title justify-center">
                              <span>Message Bidder</span>
                            </div>
                            <div className="h-[25.27px]" />
                          </th>
                        </tr>
                      </thead>

                      <tbody>
                        {currentRecords.length > 0 ? (
                          currentRecords.map((bid) => {
                            const isSelected = selectedBidderId === bid.id;
                            return (
                              <tr
                                key={bid.id}
                                className={
                                  isSelected
                                    ? "bg-[#e1f0fa] transition-colors"
                                    : "hover:bg-[#ebf3f7] transition-colors"
                                }
                              >
                                {/* Company Name */}
                                <td>
                                  <span className="ba-cell-bold">
                                    {bid.company}
                                  </span>
                                </td>

                                {/* Company Rating */}
                                <td className="text-center">
                                  {renderRatingStars(
                                    bid.rating ?? 4,
                                    "average company rating"
                                  )}
                                </td>

                                {/* Office Location */}
                                <td className="text-[#324b5c]">{bid.officeLocation}</td>

                                {/* Contact Name */}
                                <td className="text-[#324b5c]">{bid.contactName}</td>

                                {/* Contact Rating */}
                                <td className="text-center">
                                  {renderRatingStars(
                                    bid.contactRating ?? 4,
                                    "average contact rating"
                                  )}
                                </td>

                                {/* Bid Price */}
                                <td>
                                  <span className="font-semibold text-[#166534]">
                                    {bid.bidPriceFormatted}
                                  </span>
                                </td>

                                {/* View Bid Action */}
                                <td className="text-center">
                                  <div className="flex items-center justify-center">
                                    <Link
                                      href={`/requestor/requests/${requestId}?bidId=${bid.id}`}
                                      scroll={true}
                                      className="maximal-btn-action-icon"
                                      title={`View Bid Details for ${bid.company}`}
                                      aria-label={`View Bid Details for ${bid.company}`}
                                    >
                                      <FileText className="w-3.5 h-3.5" />
                                    </Link>
                                  </div>
                                </td>

                                {/* Message Bidder Action */}
                                <td className="text-center">
                                  <div className="flex items-center justify-center">
                                    <button
                                      type="button"
                                      onClick={() => handleOpenChat(bid.id)}
                                      className={`maximal-btn-action-icon ${
                                        isChatOpen && isSelected
                                          ? "bg-[#d8ecf7] border-[#7fb0ca] text-[#0f4e74]"
                                          : ""
                                      }`}
                                      title={`Message ${bid.company}`}
                                      aria-label={`Message ${bid.company}`}
                                    >
                                      <MessageSquare className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            );
                          })
                        ) : (
                          <tr>
                            <td colSpan={8} className="py-10 text-center text-xs text-[#6e8594]">
                              No matching bids found.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>

                  {/* Maximal Segmented Pagination Footer */}
                  <div className="maximal-table-footer flex-none px-4 py-3.5 bg-gradient-to-r from-[#f8fafb] to-[#edf2f5] border-t border-[#d8e2e7] text-xs text-[#5f707b]">
                    <div>
                      Showing{" "}
                      <span className="font-bold text-[#1f384a]">
                        {sortedBids.length === 0 ? 0 : (currentPage - 1) * pageSize + 1}
                      </span>{" "}
                      to{" "}
                      <span className="font-bold text-[#1f384a]">
                        {Math.min(currentPage * pageSize, sortedBids.length)}
                      </span>{" "}
                      of{" "}
                      <span className="font-bold text-[#1f384a]">
                        {sortedBids.length}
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
        </div>
      </main>

      {/* Slide-out Message Bidder Chat Drawer (matching Messages & Search Requests) */}
      <ChatSlideDrawer
        isOpen={isChatOpen}
        conversation={activeConversation}
        onClose={handleCloseChat}
        onPrev={handlePrevChat}
        onNext={handleNextChat}
        onSendMessage={handleSendMessage}
      />
    </div>
  );
}
