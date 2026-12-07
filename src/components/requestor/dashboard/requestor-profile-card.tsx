"use client";

import React, { useState } from "react";
import { User } from "lucide-react";

export interface RequestorProfileData {
  firstName: string;
  lastName: string;
  title: string;
  companyName: string;
  phone: string;
  email: string;
}

interface RequestorProfileCardProps {
  initialData?: RequestorProfileData;
  isEditing?: boolean;
}

export function RequestorProfileCard({
  initialData = {
    firstName: "John",
    lastName: "Semenduyev",
    title: "Manager",
    companyName: "Business Adviser",
    phone: "732-513-4794",
    email: "john.s.semenduyev@email.com",
  },
  isEditing = false,
}: RequestorProfileCardProps) {
  const [data, setData] = useState<RequestorProfileData>(initialData);

  const handleChange = (field: keyof RequestorProfileData, val: string) => {
    setData((prev) => ({ ...prev, [field]: val }));
  };

  return (
    <section className={`profile-panel h-full ${isEditing ? "edit-mode" : ""}`}>
      {/* Panel Header matching the client reference HTML */}
      <div className="flex items-center justify-between min-h-[38px] pb-2.5 mb-3 border-b border-[#dfe6e9]">
        <h2 className="profile-heading !mb-0">
          <span className="profile-heading-icon" aria-hidden="true">
            <User className="w-4 h-4 text-[#24475a]" />
          </span>
          <span>Profile Information</span>
        </h2>
      </div>

      {/* Profile Form Fields matching reference HTML .profile-grid */}
      <div className="profile-grid">
        {/* First Name */}
        <label>
          <span className="label-title">
            <span className="text-[12px] leading-none select-none">♟</span>
            <span>First Name</span>
          </span>
          <input
            type="text"
            value={data.firstName}
            onChange={(e) => handleChange("firstName", e.target.value)}
            readOnly={!isEditing}
            aria-readonly={!isEditing}
            tabIndex={isEditing ? undefined : -1}
            onFocus={(e) => {
              if (!isEditing) e.currentTarget.blur();
            }}
          />
        </label>

        {/* Last Name */}
        <label>
          <span className="label-title">
            <span className="text-[12px] leading-none select-none">♟</span>
            <span>Last Name</span>
          </span>
          <input
            type="text"
            value={data.lastName}
            onChange={(e) => handleChange("lastName", e.target.value)}
            readOnly={!isEditing}
            aria-readonly={!isEditing}
            tabIndex={isEditing ? undefined : -1}
            onFocus={(e) => {
              if (!isEditing) e.currentTarget.blur();
            }}
          />
        </label>

        {/* Title */}
        <label>
          <span className="label-title">
            <span className="text-[12px] leading-none select-none">♧</span>
            <span>Title</span>
          </span>
          <input
            type="text"
            value={data.title}
            onChange={(e) => handleChange("title", e.target.value)}
            readOnly={!isEditing}
            aria-readonly={!isEditing}
            tabIndex={isEditing ? undefined : -1}
            onFocus={(e) => {
              if (!isEditing) e.currentTarget.blur();
            }}
          />
        </label>

        {/* Company Name */}
        <label>
          <span className="label-title">
            <span className="text-[12px] leading-none select-none">▥</span>
            <span>Company Name</span>
          </span>
          <input
            type="text"
            value={data.companyName}
            onChange={(e) => handleChange("companyName", e.target.value)}
            readOnly={!isEditing}
            aria-readonly={!isEditing}
            tabIndex={isEditing ? undefined : -1}
            onFocus={(e) => {
              if (!isEditing) e.currentTarget.blur();
            }}
          />
        </label>

        {/* Phone Number */}
        <label>
          <span className="label-title">
            <span className="text-[12px] leading-none select-none">♧</span>
            <span>Phone Number</span>
          </span>
          <input
            type="text"
            value={data.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            readOnly={!isEditing}
            aria-readonly={!isEditing}
            tabIndex={isEditing ? undefined : -1}
            onFocus={(e) => {
              if (!isEditing) e.currentTarget.blur();
            }}
          />
        </label>

        {/* E-mail */}
        <label>
          <span className="label-title">
            <span className="text-[12px] leading-none select-none">✉</span>
            <span>E-mail</span>
          </span>
          <input
            type="email"
            value={data.email}
            onChange={(e) => handleChange("email", e.target.value)}
            readOnly={!isEditing}
            aria-readonly={!isEditing}
            tabIndex={isEditing ? undefined : -1}
            onFocus={(e) => {
              if (!isEditing) e.currentTarget.blur();
            }}
          />
        </label>
      </div>
    </section>
  );
}
