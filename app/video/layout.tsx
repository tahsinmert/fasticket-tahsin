import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fasticket Video",
  description: "Watch the Fasticket introduction video",
};

export default function VideoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
