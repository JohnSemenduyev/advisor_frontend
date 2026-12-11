import { Suspense } from "react";
import { Metadata } from "next";
import { ViewRequestView } from "@/components/bidder/view-request/view-request-view";

export const metadata: Metadata = {
  title: "View Request | BusinessAdviser",
  description: "Review organization information, attachments, and project details for a service request.",
};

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

interface ViewRequestPageProps {
  params: Promise<{
    requestId: string;
  }>;
}

async function ViewRequestContent({ params }: ViewRequestPageProps) {
  const resolvedParams = await params;
  return <ViewRequestView requestId={resolvedParams.requestId} />;
}

export default function ViewRequestPage({ params }: ViewRequestPageProps) {
  return (
    <Suspense fallback={<div className="p-8 text-center text-[#556c7b]">Loading request details...</div>}>
      <ViewRequestContent params={params} />
    </Suspense>
  );
}

