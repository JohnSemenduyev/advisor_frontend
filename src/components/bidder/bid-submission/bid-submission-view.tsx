"use client";

import React, { useState } from "react";
import { Edit3, Check } from "lucide-react";
import { BidderTopbar } from "../navigation/bidder-topbar";
import { BidSubmitFooter } from "./bid-submit-footer";
import { SEED_PROJECTS } from "../search/open-projects-table";
import {
  DEFAULT_PROJECT_ATTACHMENTS,
  MessageRequestorPanel,
  ProjectAttachmentItem,
  ProjectAttachmentsCard,
  ProjectBackStrip,
} from "../shared/project-detail-shell";

interface BidSubmissionViewProps {
  requestId?: string;
}

export function BidSubmissionView({ requestId = "10001" }: BidSubmissionViewProps) {
  const [activeTab, setActiveTab] = useState<"info" | "message">("info");
  const [isEditing, setIsEditing] = useState(false);
  const [attachments, setAttachments] = useState<ProjectAttachmentItem[]>(
    DEFAULT_PROJECT_ATTACHMENTS
  );

  const project =
    SEED_PROJECTS.find((p) => p.id === requestId) ?? SEED_PROJECTS[0];

  const [companyInfo, setCompanyInfo] = useState({
    companyName: "Business 444-567",
    officeAddress: "",
    officeCityStateZip: "",
    website: "",
  });

  const [contactInfo, setContactInfo] = useState({
    name: "Yevgeniy Semenduyev",
    title: "Manager",
    phone: "732-518-4794",
    email: "someonestsomeone62@gmail.com",
  });

  const handleAddAttachment = (item: ProjectAttachmentItem) => {
    setAttachments((prev) => [...prev, item]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#e1e4e5] via-[#f2f3f2] to-[#d8dcde] flex flex-col font-sans">
      <BidderTopbar userName="Mike A." avatarLetter="M" />

      <main className="w-full px-4 pt-3 pb-6 flex-1">
        <div className="ba-project-detail-shell ba-project-detail-shell--equal">
          <ProjectBackStrip
            backHref="/bidder/search-requests"
            activeTab={activeTab}
            onSelectTab={setActiveTab}
            rightSlot={
              activeTab === "info" ? (
                <button
                  type="button"
                  onClick={() => setIsEditing((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                    isEditing
                      ? "bg-gradient-to-b from-[#e6eef2] to-[#c5d5de] text-[#244357] border-[#93abb9]"
                      : "bg-gradient-to-b from-[#f9fcfd] to-[#d5e0e6] text-[#20445b] border-[#aabcc6] hover:brightness-105"
                  }`}
                >
                  {isEditing ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Done Editing</span>
                    </>
                  ) : (
                    <>
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </>
                  )}
                </button>
              ) : null
            }
          />

          {activeTab === "message" ? (
            <MessageRequestorPanel requestorName={project.companyName} />
          ) : (
            <>
              {/* Column 1: Attachments */}
              <div className="ba-project-col">
                <ProjectAttachmentsCard
                  attachments={attachments}
                  allowAdd
                  onAddAttachment={handleAddAttachment}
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
                      onChange={(e) =>
                        setCompanyInfo((prev) => ({
                          ...prev,
                          companyName: e.target.value,
                        }))
                      }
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
                      onChange={(e) =>
                        setCompanyInfo((prev) => ({
                          ...prev,
                          officeAddress: e.target.value,
                        }))
                      }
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
                      onChange={(e) =>
                        setCompanyInfo((prev) => ({
                          ...prev,
                          officeCityStateZip: e.target.value,
                        }))
                      }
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
                      onChange={(e) =>
                        setCompanyInfo((prev) => ({
                          ...prev,
                          website: e.target.value,
                        }))
                      }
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
                      onChange={(e) =>
                        setContactInfo((prev) => ({
                          ...prev,
                          name: e.target.value,
                        }))
                      }
                    />
                  </label>

                  <label>
                    <span>Title</span>
                    <input
                      type="text"
                      aria-label="Title"
                      value={contactInfo.title}
                      readOnly={!isEditing}
                      onChange={(e) =>
                        setContactInfo((prev) => ({
                          ...prev,
                          title: e.target.value,
                        }))
                      }
                    />
                  </label>

                  <label>
                    <span>Phone Number</span>
                    <input
                      type="text"
                      aria-label="Phone Number"
                      value={contactInfo.phone}
                      readOnly={!isEditing}
                      onChange={(e) =>
                        setContactInfo((prev) => ({
                          ...prev,
                          phone: e.target.value,
                        }))
                      }
                    />
                  </label>

                  <label>
                    <span>Email</span>
                    <input
                      type="email"
                      aria-label="Email"
                      value={contactInfo.email}
                      readOnly={!isEditing}
                      onChange={(e) =>
                        setContactInfo((prev) => ({
                          ...prev,
                          email: e.target.value,
                        }))
                      }
                    />
                  </label>
                </div>
              </section>

              {/* Bottom Action Area with Confirmation Modal */}
              <div className="col-span-full">
                <BidSubmitFooter
                  requestId={requestId}
                  onCancelHref="/bidder/search-requests"
                />
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
