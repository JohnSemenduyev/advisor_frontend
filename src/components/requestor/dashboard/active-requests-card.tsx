"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FileText, Eye } from "lucide-react";

export interface ActiveRequestItem {
  id: string;
  title: string;
  bidsReceived: number;
  status?: "Active" | "Pending Review";
}

interface ActiveRequestsCardProps {
  requests?: ActiveRequestItem[];
}

/**
 * Active Service Requests panel - markup and styling match the client reference
 * (Ref/Maximal_Requestor_Homepage_Brighter_Buttons) exactly.
 */
export function ActiveRequestsCard({
  requests = [
    { id: "2897398", title: "Guard Services", bidsReceived: 11, status: "Active" },
    { id: "4719204", title: "Maintenance", bidsReceived: 10, status: "Active" },
  ],
}: ActiveRequestsCardProps) {
  const [data] = useState<ActiveRequestItem[]>(requests);
  const [sortKey, setSortKey] = useState<keyof ActiveRequestItem>("id");
  const [sortAsc, setSortAsc] = useState(true);

  const handleSort = (key: keyof ActiveRequestItem) => {
    if (sortKey === key) {
      setSortAsc(!sortAsc);
    } else {
      setSortKey(key);
      setSortAsc(true);
    }
  };

  const sortedData = [...data].sort((a, b) => {
    const valA = a[sortKey] ?? "";
    const valB = b[sortKey] ?? "";
    if (valA < valB) return sortAsc ? -1 : 1;
    if (valA > valB) return sortAsc ? 1 : -1;
    return 0;
  });

  const ariaSort = (key: keyof ActiveRequestItem) =>
    sortKey === key ? (sortAsc ? "ascending" : "descending") : "none";

  return (
    <section className="request-panel profile-panel h-full">
      <div className="flex items-center justify-between min-h-[38px] pb-2.5 mb-3 border-b border-[#dfe6e9]">
        <h2 className="profile-heading !mb-0">
          <span className="profile-heading-icon" aria-hidden="true">
            <FileText className="w-4 h-4 text-[#24475a]" />
          </span>
          <span>Active Service Requests</span>
        </h2>

        <Link
          href="/requestor/requests/new"
          className="request-button !min-h-[25px] !px-2.5 !py-1 !text-[11px] !rounded-lg"
          title="Post a new service request"
        >
          <span>⊕</span>
          <span>Post New Request</span>
        </Link>
      </div>

      <div className="request-table-wrap">
        <table className="request-table" id="activeRequests">
          <thead>
            <tr>
              <th
                aria-sort={ariaSort("id")}
                onClick={() => handleSort("id")}
                title="Sort by Service Request ID"
              >
                Service Request ID
              </th>
              <th
                aria-sort={ariaSort("title")}
                onClick={() => handleSort("title")}
                title="Sort by Request Title"
              >
                Request Title
              </th>
              <th
                aria-sort={ariaSort("bidsReceived")}
                onClick={() => handleSort("bidsReceived")}
                title="Sort by Bids Received"
              >
                Bids Received
              </th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {sortedData.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.title}</td>
                <td>
                  <Link
                    href={`/requestor/requests/${item.id}/bids`}
                    scroll={true}
                    className="bid-pill"
                    title={`View ${item.bidsReceived} submitted bids`}
                  >
                    {item.bidsReceived}
                  </Link>
                </td>
                <td>
                  <Link
                    href={`/requestor/requests/${item.id}`}
                    scroll={true}
                    className="request-view"
                    title="View request"
                    aria-label={`View request ${item.id}`}
                  >
                    <Eye />
                  </Link>
                </td>
              </tr>
            ))}

            {sortedData.length === 0 && (
              <tr>
                <td colSpan={4} className="text-center py-6">
                  No active service requests found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
