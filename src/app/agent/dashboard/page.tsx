import { Metadata } from "next";
import ClientAgentPage from "./_client_page";

export const metadata: Metadata = {
  title: "Agent Dashboard - Private",
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {},
};

export default function Page() {
  return <ClientAgentPage />;
}
