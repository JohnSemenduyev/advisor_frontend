import { Metadata } from "next";
import { RequestBidsPageClient } from "@/components/requestor/requests/request-bids-page-client";

export const instant = false;

export function generateStaticParams() {
  return [
    { requestId: "2897398" },
    { requestId: "4719204" },
    { requestId: "6384912" },
    { requestId: "8152047" },
    { requestId: "3946185" },
    { requestId: "5620839" },
    { requestId: "7491326" },
  ];
}

interface PageProps {
  params: Promise<{ requestId: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { requestId } = await params;
  return {
    title: `Submitted Bids for Request ${requestId} | BusinessAdviser`,
    description: "View bids submitted by security companies for your request.",
  };
}

export default async function RequestorBidsPage({ params }: PageProps) {
  const { requestId } = await params;
  return <RequestBidsPageClient requestId={requestId} />;
}
