import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { GalleryGridIsland } from "./GalleryGridIsland";

export const metadata: Metadata = {
  title: "Gallery · Codetopia Community",
  description: "Photos from Codetopia Community events.",
};

export default function GalleryPage() {
  return (
    <div className="dark flex-1 bg-ink text-white min-h-screen">
      <PageHeader title="Gallery">Photos from our events.</PageHeader>

      {/* Albums Grid */}
      <GalleryGridIsland />
    </div>
  );
}
