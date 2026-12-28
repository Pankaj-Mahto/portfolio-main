import type { Metadata } from "next";
import NotFound from "@/components/NotFound";

export const metadata: Metadata = {
  title: "404 — Page Not Found | Pankaj Kumar Mahto",
  description: "The page you're looking for doesn't exist — but the portfolio does.",
};

export default function NotFoundPage() {
  return <NotFound />;
}
