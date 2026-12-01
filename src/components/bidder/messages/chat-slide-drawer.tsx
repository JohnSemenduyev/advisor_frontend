"use client";

import React, { useEffect } from "react";
import { ChatPanel } from "./chat-panel";
import { Conversation } from "./messages-types";

interface ChatSlideDrawerProps {
  isOpen: boolean;
  conversation: Conversation | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onSendMessage: (conversationId: string, text: string) => void;
}

export function ChatSlideDrawer({
  isOpen,
  conversation,
  onClose,
  onPrev,
  onNext,
  onSendMessage,
}: ChatSlideDrawerProps) {
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    }
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <div
      id="vtDetailOverlay"
      className={`messages-slide-overlay ${isOpen ? "open" : ""}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      aria-hidden={!isOpen}
    >
      <aside
        id="vtDetailDrawer"
        className="messages-slide-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Conversation details"
      >
        <div className="vtd-top flex-none">
          <div className="flex items-center gap-2 min-w-0 pr-2">
            <strong className="text-[16px] font-[650] text-[#223745] truncate">
              {conversation
                ? `Chatting with ${conversation.name}`
                : "Conversation"}
            </strong>
          </div>

          <div className="vtd-nav flex items-center gap-1.5 flex-none">
            <button
              type="button"
              onClick={onPrev}
              className="vtd-icon"
              title="Previous conversation"
              aria-label="Previous conversation"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={onNext}
              className="vtd-icon"
              title="Next conversation"
              aria-label="Next conversation"
            >
              ›
            </button>
            <button
              type="button"
              onClick={onClose}
              className="vtd-icon"
              title="Close"
              aria-label="Close"
            >
              ×
            </button>
          </div>
        </div>

        <div className="flex-1 min-h-0 flex flex-col bg-[#f8fafc] overflow-hidden">
          <ChatPanel
            conversation={conversation}
            onSendMessage={onSendMessage}
            onClose={onClose}
          />
        </div>
      </aside>
    </div>
  );
}

