"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FileText, Check } from "lucide-react";
import { BackButton } from "../../shared/back-button";
import { BidderTopbar } from "../navigation/bidder-topbar";
import { SEED_PROJECTS } from "../search/open-projects-table";
import { SEED_MY_BIDS } from "../my-bids/my-bids-table";
import {
  DEFAULT_PROJECT_ATTACHMENTS,
  ProjectAttachmentItem,
  ProjectAttachmentsCard,
} from "../shared/project-detail-shell";

interface BidSubmissionViewProps {
  requestId?: string;
}

export function BidSubmissionView({ requestId = "2897398" }: BidSubmissionViewProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isFromMyBids = searchParams.get("from") === "my-bids";
  const backHref = isFromMyBids ? "/bidder/my-bids" : "/bidder/search-requests";
  const decodedId = decodeURIComponent(requestId);

  const matchedProject = SEED_PROJECTS.find((p) => p.id === decodedId);
  const matchedBid = SEED_MY_BIDS.find((b) => b.id === decodedId);

  const displayId = matchedBid?.id ?? matchedProject?.id ?? decodedId;
  const displayTitle =
    matchedBid?.requestTitle ??
    matchedProject?.requestTitle ??
    "Unarmed Security Services";

  const [isEditing, setIsEditing] = useState(false);
  const [isDirty, setIsDirty] = useState(false);
  const [modalStep, setModalStep] = useState<"confirm" | "success" | null>(null);

  const [attachments, setAttachments] = useState<ProjectAttachmentItem[]>(
    DEFAULT_PROJECT_ATTACHMENTS
  );
  const [savedAttachments, setSavedAttachments] = useState<ProjectAttachmentItem[]>(
    DEFAULT_PROJECT_ATTACHMENTS
  );

  const [companyInfo, setCompanyInfo] = useState({
    companyName: "Business 444-567",
    officeAddress: "",
    officeCityStateZip: "",
    website: "",
  });
  const [savedCompanyInfo, setSavedCompanyInfo] = useState(companyInfo);

  const [contactInfo, setContactInfo] = useState({
    name: "Yevgeniy Semenduyev",
    title: "Manager",
    phone: "732-518-4794",
    email: "someonestsomeone62@gmail.com",
  });
  const [savedContactInfo, setSavedContactInfo] = useState(contactInfo);

  const [bidderMessage, setBidderMessage] = useState("");
  const [savedBidderMessage, setSavedBidderMessage] = useState("");

  const [bidPrice, setBidPrice] = useState("");
  const [savedBidPrice, setSavedBidPrice] = useState("");

  const formattedBidPrice =
    bidPrice.trim() === "" || Number.isNaN(Number(bidPrice))
      ? ""
      : Number(bidPrice).toLocaleString("en-US", {
          style: "currency",
          currency: "USD",
        });

  const handleStartEdit = () => {
    setSavedAttachments(attachments);
    setSavedCompanyInfo(companyInfo);
    setSavedContactInfo(contactInfo);
    setSavedBidderMessage(bidderMessage);
    setSavedBidPrice(bidPrice);
    setIsDirty(false);
    setIsEditing(true);
  };

  const handleSaveEdit = () => {
    setSavedAttachments(attachments);
    setSavedCompanyInfo(companyInfo);
    setSavedContactInfo(contactInfo);
    setSavedBidderMessage(bidderMessage);
    setSavedBidPrice(bidPrice);
    setIsDirty(false);
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setAttachments(savedAttachments);
    setCompanyInfo(savedCompanyInfo);
    setContactInfo(savedContactInfo);
    setBidderMessage(savedBidderMessage);
    setBidPrice(savedBidPrice);
    setIsDirty(false);
    setIsEditing(false);
  };

  const handleAddAttachment = (item: ProjectAttachmentItem) => {
    setAttachments((prev) => [...prev, item]);
    setIsDirty(true);
  };

  const handleDeleteAttachment = (id: string) => {
    setAttachments((prev) => prev.filter((item) => item.id !== id));
    setIsDirty(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#e1e4e5] via-[#f2f3f2] to-[#d8dcde] flex flex-col font-sans">
      <BidderTopbar
        userName="Mike A."
        avatarLetter="M"
        activeTab={isFromMyBids ? "My Bids" : "Search Requests"}
      />

      <main className="w-full px-4 pt-3 pb-6 flex-1">
        <div className="ba-project-detail-shell ba-project-detail-shell--equal">
          {/* Top Strip matching Maximal_Homepage_White_Proposal_Title (2).html */}
          <div className="ba-project-back-strip">
            <BackButton
              fallbackHref={backHref}
              title="Back"
              ariaLabel="Back"
            />

            <div className="ba-proposal-title-pill" role="heading" aria-level={1}>
              <FileText className="w-3.5 h-3.5 flex-none" strokeWidth={1.8} />
              <span className="whitespace-nowrap flex-none">
                Proposal for {displayId}
              </span>
              <span className="ba-proposal-title-divider" aria-hidden="true" />
              <span className="truncate">{displayTitle}</span>
            </div>

            <div className="ml-auto flex items-center gap-2 flex-none">
              {isEditing ? (
                <>
                  <button
                    type="button"
                    disabled={!isDirty}
                    onClick={handleSaveEdit}
                    className="ba-proposal-btn"
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={handleCancelEdit}
                    className="ba-proposal-btn"
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={handleStartEdit}
                    className="ba-proposal-btn"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalStep("confirm")}
                    className="ba-proposal-btn ba-proposal-btn--primary"
                  >
                    Submit Proposal
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Top Full-Width Row: Message from the Bidder (75%) + Bid Price (25%) */}
          <div className="ba-proposal-summary">
            <section className="ba-detail-card min-w-0">
              <h2 className="profile-heading">Message from the Bidder</h2>
              <textarea
                aria-label="Message from the Bidder"
                placeholder="Write a brief introduction to the requestor..."
                value={bidderMessage}
                readOnly={!isEditing}
                onChange={(e) => {
                  setBidderMessage(e.target.value);
                  setIsDirty(true);
                }}
                className="w-full min-h-[88px] rounded-[9px] border border-[#c2d0d9] bg-gradient-to-b from-white to-[#f8fafb] p-2.5 text-xs text-[#27353d] placeholder:text-[#6d8494] outline-none resize-y focus:bg-white focus:border-[#4e9bc0] focus:ring-2 focus:ring-[#4e9bc0]/20"
              />
            </section>

            <section className="ba-detail-card min-w-0 flex flex-col">
              <h2 className="profile-heading">Bid Price</h2>
              {isEditing ? (
                <div className="flex flex-col">
                  <label
                    htmlFor="bidPrice"
                    className="text-[12px] text-[#607887]"
                  >
                    Total bid (USD)
                  </label>
                  <div className="flex items-center gap-2 mt-[7px] bg-white border border-[#c8d5d1] rounded-[9px] p-2.5 text-[#145c38] focus-within:border-[#419c76] focus-within:ring-2 focus-within:ring-[#419c76]/15">
                    <span className="font-semibold text-[#145c38]">$</span>
                    <input
                      id="bidPrice"
                      type="number"
                      min="0"
                      step="0.01"
                      placeholder="0.00"
                      aria-label="Bid price in US dollars"
                      value={bidPrice}
                      onChange={(e) => {
                        setBidPrice(e.target.value);
                        setIsDirty(true);
                      }}
                      className="w-full min-w-0 border-0 outline-none bg-transparent text-[20px] font-semibold text-[#145c38]"
                    />
                  </div>
                </div>
              ) : (
                <div className="flex-1 flex flex-col justify-center gap-[7px]">
                  <strong
                    className={
                      formattedBidPrice
                        ? "text-[clamp(20px,2vw,30px)] font-semibold text-[#145c38] tracking-[-0.45px] leading-tight tabular-nums break-words"
                        : "text-[18px] font-medium text-[#82939a] leading-tight"
                    }
                  >
                    {formattedBidPrice || "Not entered"}
                  </strong>
                  <span className="text-[12px] text-[#607887]">
                    Total bid · USD
                  </span>
                </div>
              )}
            </section>
          </div>

          {/* Column 1: Attachments */}
          <div className="ba-project-col">
            <ProjectAttachmentsCard
              icon="paperclip"
              attachments={attachments}
              allowAdd={isEditing}
              allowDelete={isEditing}
              onAddAttachment={handleAddAttachment}
              onDeleteAttachment={handleDeleteAttachment}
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
                  value={companyInfo.companyName}
                  readOnly={!isEditing}
                  onChange={(e) => {
                    setCompanyInfo((prev) => ({
                      ...prev,
                      companyName: e.target.value,
                    }));
                    setIsDirty(true);
                  }}
                />
              </label>

              <label>
                <span>Office Address</span>
                <input
                  type="text"
                  aria-label="Office Address"
                  placeholder="Not provided"
                  value={companyInfo.officeAddress}
                  readOnly={!isEditing}
                  onChange={(e) => {
                    setCompanyInfo((prev) => ({
                      ...prev,
                      officeAddress: e.target.value,
                    }));
                    setIsDirty(true);
                  }}
                />
              </label>

              <label>
                <span>Office City, State, and Zip Code</span>
                <input
                  type="text"
                  aria-label="Office City, State, and Zip Code"
                  placeholder="Not provided"
                  value={companyInfo.officeCityStateZip}
                  readOnly={!isEditing}
                  onChange={(e) => {
                    setCompanyInfo((prev) => ({
                      ...prev,
                      officeCityStateZip: e.target.value,
                    }));
                    setIsDirty(true);
                  }}
                />
              </label>

              <label>
                <span>Website</span>
                <input
                  type="text"
                  aria-label="Website"
                  placeholder="Not provided"
                  value={companyInfo.website}
                  readOnly={!isEditing}
                  onChange={(e) => {
                    setCompanyInfo((prev) => ({
                      ...prev,
                      website: e.target.value,
                    }));
                    setIsDirty(true);
                  }}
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
                  value={contactInfo.name}
                  readOnly={!isEditing}
                  onChange={(e) => {
                    setContactInfo((prev) => ({
                      ...prev,
                      name: e.target.value,
                    }));
                    setIsDirty(true);
                  }}
                />
              </label>

              <label>
                <span>Title</span>
                <input
                  type="text"
                  aria-label="Title"
                  value={contactInfo.title}
                  readOnly={!isEditing}
                  onChange={(e) => {
                    setContactInfo((prev) => ({
                      ...prev,
                      title: e.target.value,
                    }));
                    setIsDirty(true);
                  }}
                />
              </label>

              <label>
                <span>Phone Number</span>
                <input
                  type="text"
                  aria-label="Phone Number"
                  value={contactInfo.phone}
                  readOnly={!isEditing}
                  onChange={(e) => {
                    setContactInfo((prev) => ({
                      ...prev,
                      phone: e.target.value,
                    }));
                    setIsDirty(true);
                  }}
                />
              </label>

              <label>
                <span>Email</span>
                <input
                  type="email"
                  aria-label="Email"
                  value={contactInfo.email}
                  readOnly={!isEditing}
                  onChange={(e) => {
                    setContactInfo((prev) => ({
                      ...prev,
                      email: e.target.value,
                    }));
                    setIsDirty(true);
                  }}
                />
              </label>
            </div>
          </section>
        </div>
      </main>

      {/* Confirm Proposal Submission Modal */}
      {modalStep === "confirm" && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#13232f]/50 backdrop-blur-[2px]"
          onClick={() => setModalStep(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl border border-[#d6e2e9] w-full max-w-[400px] p-6 text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-[17px] font-bold text-[#1d2e3a] mb-2">
              Confirm Proposal Submission
            </h3>
            <p className="text-xs text-[#4a6270] leading-relaxed mb-5">
              Are you sure you want to submit your proposal to the requestor?
            </p>
            <div className="flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setModalStep(null)}
                className="ba-proposal-btn"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => setModalStep("success")}
                className="ba-proposal-btn ba-proposal-btn--primary"
              >
                Submit Proposal
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Proposal Submitted Success Modal */}
      {modalStep === "success" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#13232f]/50 backdrop-blur-[2px]">
          <div className="bg-white rounded-2xl shadow-2xl border border-[#d6e2e9] w-full max-w-[380px] p-6 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#e6f5eb] text-[#1c7c43] mx-auto flex items-center justify-center">
              <Check className="w-6 h-6" strokeWidth={2.5} />
            </div>
            <p className="text-[15px] font-bold text-[#1d2e3a] leading-snug">
              Your proposal has been successfully submitted.
            </p>
            <div>
              <button
                type="button"
                onClick={() => {
                  setModalStep(null);
                  router.push(backHref);
                }}
                className="ba-proposal-btn ba-proposal-btn--primary min-w-[84px]"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
