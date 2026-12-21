import type { Metadata } from "next";

// The page is a client component, so its metadata lives here.
export const metadata: Metadata = {
  title: "Terms & Conditions",
  alternates: { canonical: "/terms-conditions" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
