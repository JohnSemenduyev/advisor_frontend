"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import { User, ClipboardList, Building2, Phone, Mail, Briefcase } from "lucide-react";
import { BidderTopbar } from "../navigation/bidder-topbar";
import { SEED_PROJECTS } from "../search/open-projects-table";
import {
  DEFAULT_PROJECT_ATTACHMENTS,
  MessageRequestorPanel,
  ProjectAttachmentsCard,
  ProjectBackStrip,
} from "../shared/project-detail-shell";

interface ViewRequestViewProps {
  requestId?: string;
}

export function ViewRequestView({ requestId = "2897398" }: ViewRequestViewProps) {
  const searchParams = useSearchParams();
  const isFromMyBids = searchParams.get("from") === "my-bids";
  const backHref = isFromMyBids ? "/bidder/my-bids" : "/bidder/search-requests";
  const [activeTab, setActiveTab] = useState<"info" | "message">("info");

  const project =
    SEED_PROJECTS.find((p) => p.id === requestId) ?? SEED_PROJECTS[0];

  const locationDisplay = `${project.city}, ${project.state}`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#e1e4e5] via-[#f2f3f2] to-[#d8dcde] flex flex-col font-sans">
      <BidderTopbar
        userName="Mike A."
        avatarLetter="M"
        activeTab={isFromMyBids ? "My Bids" : "Search Requests"}
      />

      <main className="w-full px-4 pt-3 pb-6 flex-1">
        <div className="ba-project-detail-shell ba-project-detail-shell--view">
          <ProjectBackStrip
            backHref={backHref}
            activeTab={activeTab}
            onSelectTab={setActiveTab}
          />

          {activeTab === "message" ? (
            <MessageRequestorPanel requestorName={project.companyName} />
          ) : (
            <>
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
                    <input type="text" value={project.companyName} readOnly />
                  </label>

                  <label>
                    <span className="ba-field-label">
                      <User className="w-3.5 h-3.5 text-[#50788c]" />
                      <span>Contact Name</span>
                    </span>
                    <input type="text" value="Yevgeniy Semenduyev" readOnly />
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
                    <input type="text" value="732-518-4794" readOnly />
                  </label>

                  <label>
                    <span className="ba-field-label">
                      <Mail className="w-3.5 h-3.5 text-[#50788c]" />
                      <span>Email</span>
                    </span>
                    <input
                      type="email"
                      value="someonestsomeone62@gmail.com"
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
                        <input
                          type="text"
                          value={project.requestTitle}
                          placeholder="Enter project name"
                          readOnly
                        />
                      </label>

                      <label>
                        <span>Request ID</span>
                        <input type="text" value={project.id} readOnly />
                      </label>
                    </div>

                    <label>
                      <span>Industry</span>
                      <input type="text" value="Security Services" readOnly />
                    </label>

                    <label>
                      <span>Location</span>
                      <input type="text" value={locationDisplay} readOnly />
                    </label>

                    <label className="ba-project-wide flex flex-col">
                      <span>Description</span>
                      <textarea
                        value={
                          project.description ??
                          "Provide 24/7 unarmed security services for a commercial logistics facility. Responsibilities include access control, visitor and vehicle screening, routine patrols, incident reporting, and emergency response coordination."
                        }
                        placeholder="Enter project description"
                        readOnly
                        className="flex-1"
                      />
                    </label>
                  </div>
                </section>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
