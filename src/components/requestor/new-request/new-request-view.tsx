"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  FileText,
  User,
  Building2,
  Briefcase,
  Phone,
  Mail,
  ClipboardList,
  Check,
} from "lucide-react";
import { RequestorTopbar } from "../navigation/requestor-topbar";
import {
  ProjectAttachmentItem,
  ProjectAttachmentsCard,
} from "../../bidder/shared/project-detail-shell";

export function MakeNewRequestView() {
  const router = useRouter();

  const [isEditing, setIsEditing] = useState(false);
  const [isDirty, setIsDirty] = useState(false);
  const [modalStep, setModalStep] = useState<"confirm" | "success" | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [orgInfo, setOrgInfo] = useState({
    organizationName: "Business 444-567",
    contactName: "Yevgeniy Semenduyev",
    title: "Manager",
    phone: "732-518-4794",
    email: "someonestsomeone62@gmail.com",
  });
  const [savedOrgInfo, setSavedOrgInfo] = useState(orgInfo);

  const [attachments, setAttachments] = useState<ProjectAttachmentItem[]>([]);
  const [savedAttachments, setSavedAttachments] = useState<ProjectAttachmentItem[]>([]);

  const [generalInfo, setGeneralInfo] = useState({
    projectName: "",
    industry: "",
    location: "",
    description: "",
  });
  const [savedGeneralInfo, setSavedGeneralInfo] = useState(generalInfo);

  const handleStartEdit = () => {
    setSavedOrgInfo(orgInfo);
    setSavedAttachments(attachments);
    setSavedGeneralInfo(generalInfo);
    setIsDirty(false);
    setIsEditing(true);
  };

  const handleSaveEdit = () => {
    setSavedOrgInfo(orgInfo);
    setSavedAttachments(attachments);
    setSavedGeneralInfo(generalInfo);
    setIsDirty(false);
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setOrgInfo(savedOrgInfo);
    setAttachments(savedAttachments);
    setGeneralInfo(savedGeneralInfo);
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

  const handleSubmitClick = () => {
    if (
      !generalInfo.projectName.trim() ||
      !generalInfo.industry.trim() ||
      !generalInfo.location.trim() ||
      !generalInfo.description.trim()
    ) {
      setErrorMsg("Please fill out all required General Information fields (*).");
      return;
    }
    setErrorMsg(null);
    setModalStep("confirm");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#e1e4e5] via-[#f2f3f2] to-[#d8dcde] flex flex-col font-sans">
      <RequestorTopbar userName="John Semenduyev" avatarLetter="J" />

      <main className="w-full px-4 pt-3 pb-6 flex-1">
        <div className="ba-project-detail-shell ba-project-detail-shell--view">
          {/* Top Strip */}
          <div className="ba-project-back-strip">
            <Link
              href="/requestor/dashboard"
              title="Back to homepage"
              aria-label="Back to homepage"
              className="ba-back-icon-btn"
            >
              <ArrowLeft className="w-4 h-4 text-[#344d5c]" strokeWidth={2} />
            </Link>

            <div className="ba-project-tabs">
              <button
                type="button"
                aria-selected="true"
                className="ba-project-tab-btn"
              >
                <FileText className="w-3.5 h-3.5" strokeWidth={1.8} />
                <span>Project Information</span>
              </button>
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
                    onClick={handleSubmitClick}
                    className="ba-proposal-btn ba-proposal-btn--primary"
                  >
                    Submit Request
                  </button>
                </>
              )}
            </div>
          </div>

          {errorMsg && (
            <div className="col-span-full px-4 py-2.5 rounded-xl bg-[#fef2f2] border border-[#fecaca] text-[#b91c1c] text-xs font-semibold">
              {errorMsg}
            </div>
          )}

          {/* Top Full-Width Card: Organization Information (5 fields in 1 row) */}
          <section className="ba-detail-card ba-org-strip-card">
            <h2 className="profile-heading">
              <span className="profile-heading-icon" aria-hidden="true">
                <User className="w-4 h-4 text-[#24475a]" />
              </span>
              <span>Organization Information</span>
            </h2>

            <div className="ba-detail-grid ba-org-grid-5">
              <label>
                <span className="ba-field-label">
                  <Building2 className="w-3.5 h-3.5 text-[#50788c]" />
                  <span>Organization Name</span>
                </span>
                <input
                  type="text"
                  value={orgInfo.organizationName}
                  readOnly={!isEditing}
                  onChange={(e) => {
                    setOrgInfo((prev) => ({
                      ...prev,
                      organizationName: e.target.value,
                    }));
                    setIsDirty(true);
                  }}
                />
              </label>

              <label>
                <span className="ba-field-label">
                  <User className="w-3.5 h-3.5 text-[#50788c]" />
                  <span>Contact Name</span>
                </span>
                <input
                  type="text"
                  value={orgInfo.contactName}
                  readOnly={!isEditing}
                  onChange={(e) => {
                    setOrgInfo((prev) => ({
                      ...prev,
                      contactName: e.target.value,
                    }));
                    setIsDirty(true);
                  }}
                />
              </label>

              <label>
                <span className="ba-field-label">
                  <Briefcase className="w-3.5 h-3.5 text-[#50788c]" />
                  <span>Title</span>
                </span>
                <input
                  type="text"
                  value={orgInfo.title}
                  readOnly={!isEditing}
                  onChange={(e) => {
                    setOrgInfo((prev) => ({ ...prev, title: e.target.value }));
                    setIsDirty(true);
                  }}
                />
              </label>

              <label>
                <span className="ba-field-label">
                  <Phone className="w-3.5 h-3.5 text-[#50788c]" />
                  <span>Phone Number</span>
                </span>
                <input
                  type="text"
                  value={orgInfo.phone}
                  readOnly={!isEditing}
                  onChange={(e) => {
                    setOrgInfo((prev) => ({ ...prev, phone: e.target.value }));
                    setIsDirty(true);
                  }}
                />
              </label>

              <label>
                <span className="ba-field-label">
                  <Mail className="w-3.5 h-3.5 text-[#50788c]" />
                  <span>Email</span>
                </span>
                <input
                  type="email"
                  value={orgInfo.email}
                  readOnly={!isEditing}
                  onChange={(e) => {
                    setOrgInfo((prev) => ({ ...prev, email: e.target.value }));
                    setIsDirty(true);
                  }}
                />
              </label>
            </div>
          </section>

          {/* Bottom Left: Attachments */}
          <div className="ba-project-col">
            <ProjectAttachmentsCard
              icon="paperclip"
              attachments={attachments}
              allowAdd={isEditing}
              allowDelete={isEditing && attachments.length > 0}
              onAddAttachment={handleAddAttachment}
              onDeleteAttachment={handleDeleteAttachment}
            />
          </div>

          {/* Bottom Right: General Information */}
          <div className="ba-project-col">
            <section className="ba-detail-card flex-1 flex flex-col">
              <h2 className="profile-heading">
                <span className="profile-heading-icon" aria-hidden="true">
                  <ClipboardList className="w-4 h-4 text-[#24475a]" />
                </span>
                <span>General Information</span>
              </h2>

              <div className="ba-detail-grid ba-project-info-grid flex-1">
                <label className="ba-project-wide">
                  <span>Project Name *</span>
                  <input
                    type="text"
                    placeholder="Enter project name"
                    value={generalInfo.projectName}
                    readOnly={!isEditing}
                    tabIndex={isEditing ? undefined : -1}
                    onChange={(e) => {
                      setGeneralInfo((prev) => ({
                        ...prev,
                        projectName: e.target.value,
                      }));
                      setIsDirty(true);
                      if (errorMsg) setErrorMsg(null);
                    }}
                  />
                </label>

                <label>
                  <span>Industry *</span>
                  <input
                    type="text"
                    placeholder="Enter industry"
                    value={generalInfo.industry}
                    readOnly={!isEditing}
                    tabIndex={isEditing ? undefined : -1}
                    onChange={(e) => {
                      setGeneralInfo((prev) => ({
                        ...prev,
                        industry: e.target.value,
                      }));
                      setIsDirty(true);
                      if (errorMsg) setErrorMsg(null);
                    }}
                  />
                </label>

                <label>
                  <span>Location *</span>
                  <input
                    type="text"
                    placeholder="Enter project location"
                    value={generalInfo.location}
                    readOnly={!isEditing}
                    tabIndex={isEditing ? undefined : -1}
                    onChange={(e) => {
                      setGeneralInfo((prev) => ({
                        ...prev,
                        location: e.target.value,
                      }));
                      setIsDirty(true);
                      if (errorMsg) setErrorMsg(null);
                    }}
                  />
                </label>

                <label className="ba-project-wide flex flex-col">
                  <span>Description *</span>
                  <textarea
                    placeholder="Enter project description"
                    value={generalInfo.description}
                    readOnly={!isEditing}
                    tabIndex={isEditing ? undefined : -1}
                    onChange={(e) => {
                      setGeneralInfo((prev) => ({
                        ...prev,
                        description: e.target.value,
                      }));
                      setIsDirty(true);
                      if (errorMsg) setErrorMsg(null);
                    }}
                    className="flex-1"
                  />
                </label>
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Confirm Request Submission Modal */}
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
              Confirm Request Submission
            </h3>
            <p className="text-xs text-[#4a6270] leading-relaxed mb-5">
              Are you sure you want to submit this service request?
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
                Submit Request
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Request Submitted Success Modal */}
      {modalStep === "success" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#13232f]/50 backdrop-blur-[2px]">
          <div className="bg-white rounded-2xl shadow-2xl border border-[#d6e2e9] w-full max-w-[380px] p-6 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#e6f5eb] text-[#1c7c43] mx-auto flex items-center justify-center">
              <Check className="w-6 h-6" strokeWidth={2.5} />
            </div>
            <p className="text-[15px] font-bold text-[#1d2e3a] leading-snug">
              Your request has been successfully submitted.
            </p>
            <div>
              <button
                type="button"
                onClick={() => {
                  setModalStep(null);
                  router.push("/requestor/dashboard");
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
