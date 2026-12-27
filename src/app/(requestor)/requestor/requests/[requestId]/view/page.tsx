import { Suspense } from "react";
import { Metadata } from "next";
import { RequestPostingView } from "@/components/requestor/requests/request-posting-view";

export const metadata: Metadata = {
  title: "View Request Posting | BusinessAdviser",
  description: "View service request details, organization information, and attachments.",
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

interface RequestPostingPageProps {
  params: Promise<{
    requestId: string;
  }>;
}

async function RequestPostingContent({ params }: RequestPostingPageProps) {
  const resolvedParams = await params;
  return <RequestPostingView requestId={resolvedParams.requestId} />;
}

export default function RequestPostingPage({ params }: RequestPostingPageProps) {
  return (
    <Suspense fallback={<div className="p-8 text-center text-[#556c7b]">Loading request posting...</div>}>
      <RequestPostingContent params={params} />
    </Suspense>
  );
}

