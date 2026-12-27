"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  FileText,
  User,
  Building2,
  Briefcase,
  Phone,
  Mail,
  ClipboardList,
} from "lucide-react";
import { RequestorTopbar } from "../navigation/requestor-topbar";
import { INITIAL_REQUESTS } from "./active-service-requests-view";
import {
  DEFAULT_PROJECT_ATTACHMENTS,
  ProjectAttachmentsCard,
} from "../../bidder/shared/project-detail-shell";

interface RequestPostingViewProps {
  requestId?: string;
}

export function RequestPostingView({ requestId = "2897398" }: RequestPostingViewProps) {
  const request =
    INITIAL_REQUESTS.find((r) => r.id === requestId) ?? INITIAL_REQUESTS[0];

  const locationDisplay = `${request.city}, ${request.state}`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#e1e4e5] via-[#f2f3f2] to-[#d8dcde] flex flex-col font-sans">
      <RequestorTopbar userName="John Semenduyev" avatarLetter="J" />

      <main className="w-full px-4 pt-3 pb-6 flex-1">
        <div className="ba-project-detail-shell ba-project-detail-shell--view">
          {/* Top Strip */}
          <div className="ba-project-back-strip">
            <Link
              href="/requestor/requests"
              title="Back to Active Requests"
              aria-label="Back to Active Requests"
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
          </div>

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
                <input type="text" value="Business Adviser" readOnly />
              </label>

              <label>
                <span className="ba-field-label">
                  <User className="w-3.5 h-3.5 text-[#50788c]" />
                  <span>Contact Name</span>
                </span>
                <input type="text" value="John Semenduyev" readOnly />
              </label>

              <label>
                <span className="ba-field-label">
                  <Briefcase className="w-3.5 h-3.5 text-[#50788c]" />
                  <span>Title</span>
                </span>
                <input type="text" value="Manager" readOnly />
              </label>

              <label>
                <span className="ba-field-label">
                  <Phone className="w-3.5 h-3.5 text-[#50788c]" />
                  <span>Phone Number</span>
                </span>
                <input type="text" value="732-513-4794" readOnly />
              </label>

              <label>
                <span className="ba-field-label">
                  <Mail className="w-3.5 h-3.5 text-[#50788c]" />
                  <span>Email</span>
                </span>
                <input
                  type="email"
                  value="john.s.semenduyev@email.com"
                  readOnly
                />
              </label>
            </div>
          </section>

          {/* Bottom Left: Attachments */}
          <div className="ba-project-col">
            <ProjectAttachmentsCard attachments={DEFAULT_PROJECT_ATTACHMENTS} />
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
                <div className="ba-project-wide ba-project-name-id-row">
                  <label>
                    <span>Project Name</span>
                    <input type="text" value={request.title} readOnly />
                  </label>

                  <label>
                    <span>Request ID</span>
                    <input type="text" value={request.id} readOnly />
                  </label>
                </div>

                <label>
                  <span>Industry</span>
                  <input
                    type="text"
                    value={request.industry ?? "Security Guard Services"}
                    readOnly
                  />
                </label>

                <label>
                  <span>Location</span>
                  <input type="text" value={locationDisplay} readOnly />
                </label>

                <label className="ba-project-wide flex flex-col">
                  <span>Description</span>
                  <textarea
                    value={
                      request.description ??
                      "Provide 24/7 security and facility support services as specified in the attached scope of work."
                    }
                    readOnly
                    className="flex-1"
                  />
                </label>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}

