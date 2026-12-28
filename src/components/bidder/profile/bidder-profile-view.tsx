"use client";

import React, { useRef, useState } from "react";
import { BidderTopbar } from "../navigation/bidder-topbar";
import {
  getIndustrySuggestions,
  getLocationSuggestions,
} from "@/lib/constants/search-options";
import { TagSelectionModal } from "@/components/shared/tag-selection-modal";
import {
  User,
  Sparkles,
  Building2,
  Mail,
  Phone,
  BarChart3,
  MapPin,
  ExternalLink,
  Plus,
  Trash2,
  AlertTriangle,
  X,
  Check,
} from "lucide-react";

export interface ProfileData {
  firstName: string;
  lastName: string;
  title: string;
  companyName: string;
  email: string;
  phone: string;
  streetAddress: string;
  city: string;
  state: string;
  zipCode: string;
  website: string;
}

export function BidderProfileView() {
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [activeReviewsModal, setActiveReviewsModal] = useState<
    "personal" | "company" | null
  >(null);

  // Exact fields from reference Screenshot 1 & HTML
  const [profileData, setProfileData] = useState<ProfileData>({
    firstName: "John",
    lastName: "Gomez",
    title: "Manager",
    companyName: "Business 444-567",
    email: "someonestsomeone62@gmail.com",
    phone: "732-518-4794",
    streetAddress: "",
    city: "",
    state: "",
    zipCode: "",
    website: "",
  });

  const [industries, setIndustries] = useState<string[]>([
    "Security Services",
    "Facility Management",
  ]);

  const [locations, setLocations] = useState<string[]>([
    "New Jersey",
    "New York",
    "California",
    "Texas",
  ]);

  const [isIndustryModalOpen, setIsIndustryModalOpen] = useState(false);
  const [draftIndustries, setDraftIndustries] = useState<string[]>([]);
  const addIndustryBtnRef = useRef<HTMLButtonElement>(null);

  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [draftLocations, setDraftLocations] = useState<string[]>([]);
  const addLocationBtnRef = useRef<HTMLButtonElement>(null);

  const handleProfileChange = (field: keyof ProfileData, value: string) => {
    setProfileData((prev) => ({ ...prev, [field]: value }));
  };

  const handleRemoveIndustry = (ind: string) => {
    setIndustries((prev) => prev.filter((item) => item !== ind));
  };

  const handleOpenIndustryModal = () => {
    setDraftIndustries(industries);
    setIsIndustryModalOpen(true);
  };

  const handleCloseIndustryModal = () => {
    setIsIndustryModalOpen(false);
    addIndustryBtnRef.current?.focus();
  };

  const handleAddDraftIndustry = (ind: string) => {
    setDraftIndustries((prev) =>
      prev.some((item) => item.toLowerCase() === ind.toLowerCase())
        ? prev
        : [...prev, ind]
    );
  };

  const handleRemoveDraftIndustry = (ind: string) => {
    setDraftIndustries((prev) => prev.filter((item) => item !== ind));
  };

  const handleIndustryDone = () => {
    setIndustries(draftIndustries);
    handleCloseIndustryModal();
  };

  const handleRemoveLocation = (loc: string) => {
    setLocations((prev) => prev.filter((item) => item !== loc));
  };

  const handleOpenLocationModal = () => {
    setDraftLocations(locations);
    setIsLocationModalOpen(true);
  };

  const handleCloseLocationModal = () => {
    setIsLocationModalOpen(false);
    addLocationBtnRef.current?.focus();
  };

  const handleAddDraftLocation = (loc: string) => {
    setDraftLocations((prev) =>
      prev.some((item) => item.toLowerCase() === loc.toLowerCase())
        ? prev
        : [...prev, loc]
    );
  };

  const handleRemoveDraftLocation = (loc: string) => {
    setDraftLocations((prev) => prev.filter((item) => item !== loc));
  };

  const handleLocationDone = () => {
    setLocations(draftLocations);
    handleCloseLocationModal();
  };

  const handleDeleteAccount = () => {
    setIsDeleting(true);
    setTimeout(() => {
      setIsDeleting(false);
      setShowDeleteModal(false);
      alert("Account deletion request submitted.");
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#e1e4e5] via-[#f2f3f2] to-[#d8dcde] flex flex-col font-sans">
      {/* Top Navigation Bar with Interlocking Capsule Tabs matching reference HTML & Screenshot 3 */}
      <BidderTopbar
        userName={`${profileData.firstName} ${profileData.lastName}`}
        avatarLetter={profileData.firstName.charAt(0) || "J"}
      />

      {/* Main Container - Full-width fitted two-column layout matching Reference HTML */}
      <main className="w-full px-4 pt-3 pb-3 flex flex-col">
        <div id="homepageProfile">
          {/* Left Column: Readonly / Editable Profile Information Card */}
          <div id="homepageDashboardLeft">
            <section className={`profile-panel ${isEditing ? "edit-mode" : ""}`}>
              <h2 className="profile-heading">
                <span className="profile-heading-icon" aria-hidden="true">
                  <User className="w-4 h-4 text-[#24475a]" />
                </span>
                <span>Profile Information</span>
              </h2>

              <div className="profile-grid">
                {/* First Name */}
                <label>
                  <span className="label-title">
                    <span className="text-[12px] leading-none select-none">♟</span>
                    <span>First Name</span>
                  </span>
                  <input
                    type="text"
                    value={profileData.firstName}
                    onChange={(e) => handleProfileChange("firstName", e.target.value)}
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
                    value={profileData.lastName}
                    onChange={(e) => handleProfileChange("lastName", e.target.value)}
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
                    value={profileData.title}
                    onChange={(e) => handleProfileChange("title", e.target.value)}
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
                    value={profileData.companyName}
                    onChange={(e) => handleProfileChange("companyName", e.target.value)}
                    readOnly={!isEditing}
                    aria-readonly={!isEditing}
                    tabIndex={isEditing ? undefined : -1}
                    onFocus={(e) => {
                      if (!isEditing) e.currentTarget.blur();
                    }}
                  />
                </label>

                {/* Email */}
                <label>
                  <span className="label-title">
                    <span className="text-[12px] leading-none select-none">✉</span>
                    <span>Email</span>
                  </span>
                  <input
                    type="email"
                    value={profileData.email}
                    onChange={(e) => handleProfileChange("email", e.target.value)}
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
                    type="tel"
                    value={profileData.phone}
                    onChange={(e) => handleProfileChange("phone", e.target.value)}
                    readOnly={!isEditing}
                    aria-readonly={!isEditing}
                    tabIndex={isEditing ? undefined : -1}
                    onFocus={(e) => {
                      if (!isEditing) e.currentTarget.blur();
                    }}
                  />
                </label>

                {/* Office Address Subsection */}
                <div className="office-address-block">
                  <div className="office-address-title">
                    <span className="text-[12px] leading-none select-none">⌖</span>
                    <span>Office Address</span>
                  </div>
                  <div className="office-address-fields">
                    <label>
                      <span>Street Address</span>
                      <input
                        type="text"
                        placeholder="Enter street address"
                        value={profileData.streetAddress}
                        onChange={(e) => handleProfileChange("streetAddress", e.target.value)}
                        readOnly={!isEditing}
                        aria-readonly={!isEditing}
                        tabIndex={isEditing ? undefined : -1}
                        onFocus={(e) => {
                          if (!isEditing) e.currentTarget.blur();
                        }}
                      />
                    </label>
                    <label>
                      <span>City</span>
                      <input
                        type="text"
                        placeholder="Enter city"
                        value={profileData.city}
                        onChange={(e) => handleProfileChange("city", e.target.value)}
                        readOnly={!isEditing}
                        aria-readonly={!isEditing}
                        tabIndex={isEditing ? undefined : -1}
                        onFocus={(e) => {
                          if (!isEditing) e.currentTarget.blur();
                        }}
                      />
                    </label>
                    <label>
                      <span>State</span>
                      <input
                        type="text"
                        placeholder="Select or enter state"
                        value={profileData.state}
                        onChange={(e) => handleProfileChange("state", e.target.value)}
                        readOnly={!isEditing}
                        aria-readonly={!isEditing}
                        tabIndex={isEditing ? undefined : -1}
                        onFocus={(e) => {
                          if (!isEditing) e.currentTarget.blur();
                        }}
                      />
                    </label>
                    <label>
                      <span>ZIP Code</span>
                      <input
                        type="text"
                        placeholder="Enter ZIP code"
                        value={profileData.zipCode}
                        onChange={(e) => handleProfileChange("zipCode", e.target.value)}
                        readOnly={!isEditing}
                        aria-readonly={!isEditing}
                        tabIndex={isEditing ? undefined : -1}
                        onFocus={(e) => {
                          if (!isEditing) e.currentTarget.blur();
                        }}
                      />
                    </label>
                  </div>
                </div>

                {/* Company Website */}
                <label>
                  <span className="label-title">
                    <span className="text-[12px] leading-none select-none">↗</span>
                    <span>Company Website</span>
                  </span>
                  <input
                    type="url"
                    placeholder="Enter company website"
                    value={profileData.website}
                    onChange={(e) => handleProfileChange("website", e.target.value)}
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
          </div>

          {/* Right Column: 3 Stacked Cards (Bids Summary, Industries, Geographic Reach) */}
          <div id="homepageDashboardRight">
            {/* 1. Bids Summary Card */}
            <section className="bids-panel">
              <h2>
                <span className="chart-icon" aria-hidden="true">
                  <BarChart3 className="w-4 h-4 text-[#24475a]" />
                </span>
                <span>Bids Summary</span>
              </h2>

              <div className="bid-tiles">
                {/* Accepted Tile */}
                <div className="bid-tile">
                  <div className="bid-tile-heading">
                    <span className="status-check">✓</span>
                    <strong>Accepted</strong>
                  </div>
                  <div className="flex items-end justify-between">
                    <div className="bid-count">4</div>
                    <span className="new-pill">New</span>
                  </div>
                </div>

                {/* All Bids Tile */}
                <div className="bid-tile">
                  <div className="bid-tile-heading">
                    <span className="status-check status-total" aria-hidden="true">
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect x="7" y="3" width="13" height="16" rx="2" />
                        <path d="M4 7v13a1 1 0 0 0 1 1h11M10 8h7M10 12h7M10 16h4" />
                      </svg>
                    </span>
                    <strong>All Bids</strong>
                  </div>
                  <div className="bid-count">11</div>
                </div>

                {/* My Rating Tile */}
                <button
                  type="button"
                  className="bid-tile buyer-rating-tile"
                  onClick={() => setActiveReviewsModal("personal")}
                  aria-label="My Rating: 4 out of 5 stars. View buyer reviews"
                >
                  <span className="bid-tile-heading">
                    <strong>My Rating</strong>
                  </span>
                  <span className="buyer-rating-stars" aria-hidden="true">
                    ★★★★<span className="empty-rating-star">★</span>
                  </span>
                  <span className="buyer-rating-link">
                    4.0 / 5 <span>View reviews ›</span>
                  </span>
                </button>

                {/* Company Rating Tile */}
                <button
                  type="button"
                  className="bid-tile buyer-rating-tile"
                  onClick={() => setActiveReviewsModal("company")}
                  aria-label="Company Rating: 5 out of 5 stars. View buyer reviews"
                >
                  <span className="bid-tile-heading">
                    <strong>Company Rating</strong>
                  </span>
                  <span className="buyer-rating-stars" aria-hidden="true">
                    ★★★★★
                  </span>
                  <span className="buyer-rating-link">
                    5.0 / 5 <span>View reviews ›</span>
                  </span>
                </button>
              </div>
            </section>

            {/* 2. Industries Card */}
            <section aria-label="Industries" id="homepageIndustries">
              <h2 className="industries-heading">
                <span className="industries-icon" aria-hidden="true">
                  <Building2 className="w-4 h-4 text-[#24475a]" />
                </span>
                <span>Industries</span>
              </h2>

              <div className="industry-tags" id="industryTags">
                {industries.map((ind) => (
                  <span key={ind} className="industry-tag">
                    <span>{ind}</span>
                    {isEditing && (
                      <button
                        type="button"
                        onClick={() => handleRemoveIndustry(ind)}
                        aria-label={`Remove ${ind}`}
                      >
                        ×
                      </button>
                    )}
                  </span>
                ))}
              </div>

              {isEditing && (
                <button
                  ref={addIndustryBtnRef}
                  type="button"
                  className="industry-add"
                  aria-haspopup="dialog"
                  onClick={handleOpenIndustryModal}
                >
                  + Add Industry
                </button>
              )}
            </section>

            {/* 3. Geographic Reach Card */}
            <section aria-label="Geographic Reach" id="homepageReach">
              <h2 className="industries-heading">
                <span className="industries-icon" aria-hidden="true">
                  <MapPin className="w-4 h-4 text-[#24475a]" />
                </span>
                <span>Geographic Reach</span>
              </h2>

              <div className="reach-tags" id="reachTags">
                {locations.map((loc) => (
                  <span key={loc} className="reach-tag">
                    <span>{loc}</span>
                    {isEditing && (
                      <button
                        type="button"
                        onClick={() => handleRemoveLocation(loc)}
                        aria-label={`Remove ${loc}`}
                      >
                        ×
                      </button>
                    )}
                  </span>
                ))}
              </div>

              {isEditing && (
                <button
                  ref={addLocationBtnRef}
                  type="button"
                  className="reach-add"
                  aria-haspopup="dialog"
                  onClick={handleOpenLocationModal}
                >
                  + Add Location
                </button>
              )}
            </section>
          </div>
        </div>

        {/* Bottom Right Actions (Edit Profile, Delete Account) */}
        <div id="homepageAccountActions">
          <button
            type="button"
            aria-pressed={isEditing}
            className={`edit-profile-account ${isEditing ? "active" : ""}`}
            onClick={() => {
              if (isEditing) {
                setIsIndustryModalOpen(false);
                setIsLocationModalOpen(false);
              }
              setIsEditing(!isEditing);
            }}
          >
            {isEditing ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Done Editing</span>
              </>
            ) : (
              <>
                <span>✎</span>
                <span>Edit Profile</span>
              </>
            )}
          </button>

          <button
            type="button"
            className="delete-account"
            onClick={() => setShowDeleteModal(true)}
          >
            <span>▤</span>
            <span>Delete Account</span>
          </button>
        </div>
      </main>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0a161faa]/60 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="w-full max-w-[430px] rounded-2xl overflow-hidden border border-[#a8b7bf] bg-gradient-to-br from-[#ffffff] to-[#f0f4f6] shadow-2xl text-left">
            <div className="flex items-center gap-3.5 p-6 pb-3">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#feebe9] to-[#fbd3cf] border border-[#f3a8a0] flex items-center justify-center text-[#c43224] flex-none">
                <AlertTriangle className="w-5 h-5 stroke-[2.2]" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#1f2d36] leading-tight">
                  Delete Account?
                </h3>
                <p className="text-xs text-[#6e828f] mt-0.5">
                  Permanent action
                </p>
              </div>
            </div>

            <p className="px-6 py-2 text-xs text-[#526673] leading-relaxed">
              Are you sure you want to permanently delete your contractor profile and remove all active bids? This action cannot be reversed.
            </p>

            <div className="flex items-center justify-end gap-2.5 p-4 px-6 border-t border-[#d8e2e7] bg-[#edf2f5]/60 mt-4">
              <button
                type="button"
                onClick={() => setShowDeleteModal(false)}
                disabled={isDeleting}
                className="px-4 py-2 text-xs font-semibold rounded-xl border border-[#b8c6ce] bg-gradient-to-b from-[#fff] to-[#e8edf0] text-[#334550] shadow-xs hover:brightness-95 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteAccount}
                disabled={isDeleting}
                className="px-4 py-2 text-xs font-semibold rounded-xl bg-gradient-to-b from-[#ed3535] to-[#b90011] text-white flex items-center gap-1.5 cursor-pointer shadow-md hover:brightness-105"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{isDeleting ? "Deleting..." : "Delete Account"}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Enter Industries Modal (matches Search Requests picker) */}
      {isEditing && isIndustryModalOpen && (
        <TagSelectionModal
          modalId="ba-industry-modal"
          titleId="profile-industry-modal-title"
          title="Enter Industries"
          inputId="profile-industry-query"
          placeholder="Enter industries"
          selectedItems={draftIndustries}
          getSuggestions={getIndustrySuggestions}
          onAdd={handleAddDraftIndustry}
          onRemove={handleRemoveDraftIndustry}
          onClose={handleCloseIndustryModal}
          onDone={handleIndustryDone}
        />
      )}

      {/* Enter Locations Modal (matches Search Requests picker) */}
      {isEditing && isLocationModalOpen && (
        <TagSelectionModal
          modalId="ba-location-modal"
          titleId="profile-location-modal-title"
          title="Enter Locations"
          inputId="profile-location-query"
          placeholder="Enter states or cities"
          selectedItems={draftLocations}
          getSuggestions={getLocationSuggestions}
          onAdd={handleAddDraftLocation}
          onRemove={handleRemoveDraftLocation}
          onClose={handleCloseLocationModal}
          onDone={handleLocationDone}
        />
      )}
      {/* Buyer Reviews Modal */}
      {activeReviewsModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#102d4a]/40 backdrop-blur-[2px]"
          onClick={() => setActiveReviewsModal(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="buyer-reviews-title"
            className="w-full max-w-[460px] max-h-[85vh] overflow-auto rounded-2xl border border-[#d3dfe6] bg-[#f7fafb] p-[22px] text-[#103c60] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 id="buyer-reviews-title" className="m-0 text-[19px] font-bold">
                {activeReviewsModal === "personal"
                  ? "My Rating — Buyer Reviews"
                  : "Company Rating — Buyer Reviews"}
              </h2>
              <button
                type="button"
                onClick={() => setActiveReviewsModal(null)}
                aria-label="Close reviews"
                className="border-0 bg-transparent text-2xl leading-none cursor-pointer text-[#526b7b] hover:text-[#103c60]"
              >
                ×
              </button>
            </div>

            <div className="mt-3 flex items-center gap-2">
              <span className="buyer-rating-stars text-[19px]">
                {activeReviewsModal === "personal" ? (
                  <>
                    ★★★★<span className="empty-rating-star">★</span>
                  </>
                ) : (
                  "★★★★★"
                )}
              </span>
              <strong className="text-sm">
                {activeReviewsModal === "personal" ? "4.0 / 5" : "5.0 / 5"}
              </strong>
            </div>

            <p className="my-3 text-xs text-[#647987]">
              Sample buyer reviews — demonstration only.
            </p>

            <div className="space-y-2.5">
              {(activeReviewsModal === "personal"
                ? [
                    "Professional communication and a clear proposal.",
                    "Responsive throughout the bidding process.",
                  ]
                : [
                    "Excellent service and professional team.",
                    "Reliable company with great communication.",
                  ]
              ).map((reviewText, idx) => (
                <article
                  key={idx}
                  className="rounded-[10px] border border-[#dce5ea] bg-white p-[13px]"
                >
                  <strong className="text-sm">Sample buyer {idx + 1}</strong>
                  <div className="buyer-rating-stars mt-1.5 text-[19px]">
                    {activeReviewsModal === "personal" ? (
                      <>
                        ★★★★<span className="empty-rating-star">★</span>
                      </>
                    ) : (
                      "★★★★★"
                    )}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#27353d]">
                    {reviewText}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
