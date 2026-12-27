"use client";

import React, { useState } from "react";
import Link from "next/link";
import { History, Eye } from "lucide-react";
import { LeaveReviewModal } from "./leave-review-modal";

export interface HistoryRequestItem {
  id: string;
  title: string;
  bidsReceived: number;
  bidAccepted: string;
  companyName?: string;
  contactName?: string;
  rating?: number;
  reviewComment?: string;
  contactRating?: number;
  contactReviewComment?: string;
}

interface RequestHistoryCardProps {
  history?: HistoryRequestItem[];
}

/**
 * Service Request History panel - markup and styling match the client reference
 * (Ref/Maximal_Requestor_Homepage_Brighter_Buttons) exactly.
 */
export function RequestHistoryCard({
  history = [
    {
      id: "6384912",
      title: "Guard Services",
      bidsReceived: 11,
      bidAccepted: "John Semenduyev, Maximal Security Services",
      companyName: "Maximal Security Services",
      contactName: "John Semenduyev",
      rating: 0,
      contactRating: 0,
    },
    {
      id: "8152047",
      title: "Maintenance",
      bidsReceived: 10,
      bidAccepted: "John Semenduyev, Maximal Security Services",
      companyName: "Maximal Security Services",
      contactName: "John Semenduyev",
      rating: 5,
      contactRating: 5,
    },
  ],
}: RequestHistoryCardProps) {
  const [data, setData] = useState<HistoryRequestItem[]>(history);
  const [selectedReviewItem, setSelectedReviewItem] =
    useState<HistoryRequestItem | null>(null);

  const handleReviewSubmitted = (
    requestId: string,
    companyRating: number,
    companyComment: string,
    contactRating: number,
    contactComment: string
  ) => {
    setData((prev) =>
      prev.map((item) =>
        item.id === requestId
          ? {
              ...item,
              rating: companyRating,
              reviewComment: companyComment,
              contactRating,
              contactReviewComment: contactComment,
            }
          : item
      )
    );
  };

  const renderStars = (rating?: number) => {
    const value = Math.max(0, Math.min(5, rating ?? 0));
    return "★".repeat(value) + "☆".repeat(5 - value);
  };

  return (
    <>
      <section className="request-panel" id="requestHistory">
        <div className="request-heading">
          <h2>
            <span className="request-icon" aria-hidden="true">
              <History />
            </span>
            <span>Service Request History</span>
          </h2>

          <span className="request-note">Completed &amp; Contracted Records</span>
        </div>

        <div className="request-table-wrap">
          <table className="request-table history-table">
            <thead>
              <tr>
                <th>Service Request ID</th>
                <th>Request Title</th>
                <th>Bids Received</th>
                <th>Bid Accepted</th>
                <th>Company Review</th>
                <th>Contact Review</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {data.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.title}</td>
                  <td>
                    <Link
                      href={`/requestor/requests/${item.id}/bids`}
                      scroll={true}
                      className="bid-pill"
                      title={`View ${item.bidsReceived} bids`}
                    >
                      {item.bidsReceived}
                    </Link>
                  </td>
                  <td>{item.bidAccepted}</td>

                  <td>
                    {item.rating && item.rating > 0 ? (
                      <span className="review-stars rated">
                        {renderStars(item.rating)}
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSelectedReviewItem(item)}
                        className="request-button"
                      >
                        Review
                      </button>
                    )}
                  </td>
                  <td>
                    {item.contactRating && item.contactRating > 0 ? (
                      <span className="review-stars rated">
                        {renderStars(item.contactRating)}
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSelectedReviewItem(item)}
                        className="request-button"
                      >
                        Review
                      </button>
                    )}
                  </td>

                  <td>
                    <Link
                      href={`/requestor/requests/${item.id}`}
                      scroll={true}
                      className="request-view"
                      title="View request"
                      aria-label={`View request ${item.id}`}
                    >
                      <Eye />
                    </Link>
                  </td>
                </tr>
              ))}

              {data.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-6">
                    No completed service requests found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {selectedReviewItem && (
        <LeaveReviewModal
          isOpen={true}
          onClose={() => setSelectedReviewItem(null)}
          requestId={selectedReviewItem.id}
          providerName={
            selectedReviewItem.companyName ?? selectedReviewItem.bidAccepted
          }
          contactName={selectedReviewItem.contactName}
          onReviewSubmitted={handleReviewSubmitted}
        />
      )}
    </>
  );
}
