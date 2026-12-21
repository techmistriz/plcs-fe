import type { Metadata } from "next";
import SummitSecretriatClient from "./SummitSecretriatClient";

export const metadata: Metadata = {
  title: "Summit Secretariat",
  alternates: { canonical: "/summit-secretariat" },
};

export default function Page() {
  return <SummitSecretriatClient />;
}
