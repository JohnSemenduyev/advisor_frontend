"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import { RequestorTopbar } from "../navigation/requestor-topbar";
import { getRequestData } from "./bids-data";
import {
  ProjectAttachmentItem,
  ProjectAttachmentsCard,
} from "../../bidder/shared/project-detail-shell";

export interface RequestBidDetailViewProps {
  requestId?: string;
  bidId?: string;
}

export function RequestBidDetailView({
  requestId = "2897398",
  bidId,
}: RequestBidDetailViewProps) {
  const requestData = getRequestData(requestId);
  const selectedBid =
    (bidId ? requestData.bids.find((b) => b.id === bidId) : null) ||
    requestData.bids[0];

  const bidder = selectedBid.bidderDetails;
  const cityStateZip = [bidder.city, bidder.state, bidder.zipCode]
    .filter(Boolean)
    .join(", ");

  const mappedAttachments: ProjectAttachmentItem[] = selectedBid.attachments.map(
    (att) => ({
      id: att.id,
      fileName: att.description,
      attachmentLabel: att.fileName,
      downloadName: att.fileName,
      href: `data:text/plain;charset=utf-8,${encodeURIComponent(
        `${att.description} (${att.fileName}) - Submitted by ${bidder.companyName}`
      )}`,
    })
  );

  const bidderIntro =
    selectedBid.messages.find((m) => m.isBidder)?.body ||
    `We are pleased to submit our proposal for ${requestData.requestTitle}. Our team at ${bidder.companyName} is ready to support your requirements.`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#e1e4e5] via-[#f2f3f2] to-[#d8dcde] flex flex-col font-sans">
      <RequestorTopbar userName="John Semenduyev" avatarLetter="J" />

      <main className="w-full px-4 pt-3 pb-6 flex-1">
        <div className="ba-project-detail-shell ba-project-detail-shell--equal">
          {/* Top Strip: Back button + Proposal Title Pill (no Edit or Submit Proposal buttons) */}
          <div className="ba-project-back-strip">
            <Link
              href={`/requestor/requests/${requestData.requestId}`}
              title="Back to Bids"
              aria-label="Back to Bids"
              className="ba-back-icon-btn"
            >
              <ArrowLeft className="w-4 h-4 text-[#344d5c]" strokeWidth={2} />
            </Link>

            <div className="ba-proposal-title-pill" role="heading" aria-level={1}>
              <FileText className="w-3.5 h-3.5 flex-none" strokeWidth={1.8} />
              <span className="whitespace-nowrap flex-none">
                Proposal for {requestData.requestId}
              </span>
              <span className="ba-proposal-title-divider" aria-hidden="true" />
              <span className="truncate">{requestData.requestTitle}</span>
            </div>
          </div>

          {/* Top Full-Width Card: Message from the Bidder (at the top when viewing bid) */}
          <section className="col-span-full ba-detail-card">
            <h2 className="profile-heading">Message from the Bidder</h2>
            <textarea
              aria-label="Message from the Bidder"
              value={bidderIntro}
              readOnly
              className="w-full min-h-[100px] rounded-[9px] border border-[#c2d0d9] bg-gradient-to-b from-white to-[#f8fafb] p-2.5 text-xs text-[#27353d] outline-none resize-none cursor-default"
            />
          </section>

          {/* Column 1: Attachments */}
          <div className="ba-project-col">
            <ProjectAttachmentsCard
              icon="paperclip"
              attachments={mappedAttachments}
            />
          </div>

          {/* Column 2: Company Information */}
          <section className="ba-detail-card">
            <h2 className="profile-heading">Company Information</h2>
            <div className="ba-detail-grid ba-detail-grid--single">
              <label>
                <span>Company Name</span>
                <input
                  type="text"
                  aria-label="Company Name"
                  value={bidder.companyName}
                  readOnly
                />
              </label>

              <label>
                <span>Office Address</span>
                <input
                  type="text"
                  aria-label="Office Address"
                  placeholder="Not provided"
                  value={bidder.streetAddress}
                  readOnly
                />
              </label>

              <label>
                <span>Office City, State, and Zip Code</span>
                <input
                  type="text"
                  aria-label="Office City, State, and Zip Code"
                  placeholder="Not provided"
                  value={cityStateZip}
                  readOnly
                />
              </label>

              <label>
                <span>Website</span>
                <input
                  type="text"
                  aria-label="Website"
                  placeholder="Not provided"
                  value={bidder.website}
                  readOnly
                />
              </label>
            </div>
          </section>

          {/* Column 3: Bidder Contact Information */}
          <section className="ba-detail-card">
            <h2 className="profile-heading">Bidder Contact Information</h2>
            <div className="ba-detail-grid ba-detail-grid--single">
              <label>
                <span>Name</span>
                <input
                  type="text"
                  aria-label="Name"
                  value={`${bidder.firstName} ${bidder.lastName}`.trim()}
                  readOnly
                />
              </label>

              <label>
                <span>Title</span>
                <input
                  type="text"
                  aria-label="Title"
                  value={bidder.title}
                  readOnly
                />
              </label>

              <label>
                <span>Phone Number</span>
                <input
                  type="text"
                  aria-label="Phone Number"
                  value={bidder.phone}
                  readOnly
                />
              </label>

              <label>
                <span>Email</span>
                <input
                  type="email"
                  aria-label="Email"
                  value={bidder.email}
                  readOnly
                />
              </label>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
