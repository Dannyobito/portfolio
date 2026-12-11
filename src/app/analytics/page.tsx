import type { Metadata } from "next";
import { connection } from "next/server";
import { AnalyticsDashboard } from "./AnalyticsDashboard";
import { AnalyticsLogin } from "./AnalyticsLogin";
import { hasAnalyticsSession } from "@/lib/analytics-auth";

export const metadata: Metadata = {
  title: "Analytics",
  robots: { index: false, follow: false },
};

export default async function AnalyticsPage() {
  await connection();
  const authenticated = await hasAnalyticsSession();

  return (
    <div id="content" className="min-h-[70vh]">
      {authenticated ? <AnalyticsDashboard /> : <AnalyticsLogin />}
    </div>
  );
}
