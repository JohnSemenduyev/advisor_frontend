"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, FileText, MessageSquare, Search, Plus, Download, Paperclip, Trash2 } from "lucide-react";

export interface ProjectAttachmentItem {
  id: string;
  fileName: string;
  attachmentLabel: string;
  downloadName: string;
  href: string;
}

export const DEFAULT_PROJECT_ATTACHMENTS: ProjectAttachmentItem[] = [
  {
    id: "att-1",
    fileName: "Request for Proposal",
    attachmentLabel: "Sample_RFP.txt",
    downloadName: "Sample_RFP.txt",
    href: "data:text/plain;charset=utf-8,Sample%20RFP%3A%20Commercial%20Facility%20Security%20Services.%20Provide%2024/7%20unarmed%20guard%20coverage%2C%20access%20control%20and%20patrols.",
  },
  {
    id: "att-2",
    fileName: "Scope of Work",
    attachmentLabel: "Sample_Scope_of_Work.txt",
    downloadName: "Sample_Scope_of_Work.txt",
    href: "data:text/plain;charset=utf-8,Sample%20scope%3A%20Visitor%20screening%2C%20vehicle%20access%20control%2C%20patrols%2C%20incident%20reports%20and%20emergency%20coordination.",
  },
  {
    id: "att-3",
    fileName: "Pricing Schedule",
    attachmentLabel: "Sample_Pricing_Schedule.csv",
    downloadName: "Sample_Pricing_Schedule.csv",
    href: "data:text/plain;charset=utf-8,Service%2CWeekly%20Hours%2CHourly%20Rate%0AUnarmed%20Security%20Officer%2C168%2C28.00%0A",
  },
  {
    id: "att-4",
    fileName: "Insurance Requirements",
    attachmentLabel: "Sample_Insurance_Requirements.txt",
    downloadName: "Sample_Insurance_Requirements.txt",
    href: "data:text/plain;charset=utf-8,Sample%20requirements%3A%20General%20liability%2C%20workers%20compensation%20and%20applicable%20automobile%20liability%20coverage.",
  },
  {
    id: "att-5",
    fileName: "Site Information",
    attachmentLabel: "Sample_Site_Information.txt",
    downloadName: "Sample_Site_Information.txt",
    href: "data:text/plain;charset=utf-8,Sample%20site%3A%20Commercial%20logistics%20facility%2C%20New%20Jersey.%20Coverage%3A%2024%20hours%20daily.",
  },
];

interface ProjectBackStripProps {
  backHref?: string;
  activeTab: "info" | "message";
  onSelectTab: (tab: "info" | "message") => void;
  rightSlot?: React.ReactNode;
}

export function ProjectBackStrip({
  backHref = "/bidder/search-requests",
  activeTab,
  onSelectTab,
  rightSlot,
}: ProjectBackStripProps) {
  return (
    <div className="ba-project-back-strip">
      <Link
        href={backHref}
        title="Back to all available projects"
        aria-label="Back to all available projects"
        className="ba-back-icon-btn"
      >
        <ArrowLeft className="w-4 h-4 text-[#344d5c]" strokeWidth={2} />
      </Link>

      <div className="ba-project-tabs" role="tablist" aria-label="Project sections">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "info"}
          onClick={() => onSelectTab("info")}
          className="ba-project-tab-btn"
        >
          <FileText className="w-3.5 h-3.5" strokeWidth={1.8} />
          <span>Project Information</span>
        </button>
      </div>

      {rightSlot && <div className="ml-auto flex items-center gap-2">{rightSlot}</div>}
    </div>
  );
}

interface MessageRequestorPanelProps {
  requestorName?: string;
}

export function MessageRequestorPanel({ requestorName }: MessageRequestorPanelProps) {
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  const handleSaveDraft = () => {
    setStatus("Draft saved.");
  };

  const handleSend = () => {
    if (!message.trim()) {
      setStatus("Please write a message before sending.");
      return;
    }
    setStatus(
      requestorName
        ? `Message sent to ${requestorName}.`
        : "Message sent to requestor."
    );
    setMessage("");
  };

  return (
    <section className="ba-message-panel">
      <h3>Message Requestor</h3>
      <textarea
        aria-label="Message"
        placeholder="Write your message..."
        value={message}
        onChange={(e) => {
          setMessage(e.target.value);
          if (status) setStatus(null);
        }}
      />
      <div className="ba-message-actions">
        <button type="button" onClick={handleSaveDraft}>
          Save Draft
        </button>
        <button
          type="button"
          className="ba-message-send-btn"
          onClick={handleSend}
        >
          Send
        </button>
      </div>
      {status && (
        <div className="ba-message-status" role="status">
          {status}
        </div>
      )}
    </section>
  );
}

interface ProjectAttachmentsCardProps {
  attachments: ProjectAttachmentItem[];
  icon?: "search" | "paperclip";
  allowAdd?: boolean;
  allowDelete?: boolean;
  onAddAttachment?: (item: ProjectAttachmentItem) => void;
  onDeleteAttachment?: (id: string) => void;
}

export function ProjectAttachmentsCard({
  attachments,
  icon = "search",
  allowAdd = false,
  allowDelete = false,
  onAddAttachment,
  onDeleteAttachment,
}: ProjectAttachmentsCardProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !onAddAttachment) return;
    const label = file.name.replace(/\.[^/.]+$/, "") || "Uploaded Document";
    onAddAttachment({
      id: `att-${Date.now()}`,
      fileName: label,
      attachmentLabel: file.name,
      downloadName: file.name,
      href: URL.createObjectURL(file),
    });
    e.target.value = "";
  };

  return (
    <section className="ba-detail-card">
      <h2 className="profile-heading">
        <span className="profile-heading-icon" aria-hidden="true">
          {icon === "paperclip" ? (
            <Paperclip className="w-3.5 h-3.5 text-[#24475a]" />
          ) : (
            <Search className="w-3.5 h-3.5 text-[#24475a]" />
          )}
        </span>
        <span>Attachments</span>
      </h2>

      <div className="ba-attachment-table">
        <div
          className={`ba-attachment-header ${
            allowDelete ? "ba-attachment-header--with-delete" : ""
          }`}
        >
          <span>File Name</span>
          <span>Attachment</span>
          <span aria-hidden="true" />
          {allowDelete && <span aria-hidden="true" />}
        </div>
        <div className="ba-attachment-rows">
          {attachments.map((item) => (
            <div
              key={item.id}
              className={`ba-attachment-row ${
                allowDelete ? "ba-attachment-row--with-delete" : ""
              }`}
            >
              <div className="ba-attachment-name">
                <span className="ba-attachment-file-icon" aria-hidden="true">
                  <FileText className="w-3.5 h-3.5 text-[#5c788a]" />
                </span>
                <span>{item.fileName}</span>
              </div>
              <div className="ba-attachment-filename">
                <a download={item.downloadName} href={item.href}>
                  {item.attachmentLabel}
                </a>
              </div>
              <a
                download={item.downloadName}
                href={item.href}
                title={`Download ${item.attachmentLabel}`}
                aria-label={`Download ${item.attachmentLabel}`}
                className="ba-attachment-dl-btn"
              >
                <Download className="w-3.5 h-3.5" />
              </a>
              {allowDelete && (
                <button
                  type="button"
                  onClick={() => onDeleteAttachment?.(item.id)}
                  title={`Remove ${item.attachmentLabel}`}
                  aria-label={`Remove ${item.attachmentLabel}`}
                  className="ba-attachment-dl-btn ba-attachment-del-btn"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {allowAdd && (
        <>
          <input
            ref={fileInputRef}
            type="file"
            className="hidden"
            onChange={handleFileChange}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="ba-add-attachment-btn"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Attachment</span>
          </button>
        </>
      )}
    </section>
  );
}

