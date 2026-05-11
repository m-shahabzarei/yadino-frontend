import type {Metadata} from "next";
import dynamic from "next/dynamic";

import {ToolRouteSkeleton} from "@/features/tools/components/tool-route-skeleton";

const ToolsExplorer = dynamic(
  () => import("@/features/tools/components/tools-explorer").then((mod) => mod.ToolsExplorer),
  {
    loading: () => <ToolRouteSkeleton />,
  }
);

export const metadata: Metadata = {
  title: "ابزارها",
  description: "مرور ابزارهای هوش مصنوعی یادینو برای تولید محتوا، تصویر، ویدیو و طراحی آموزشی.",
};

export default function ToolsPage() {
  return <ToolsExplorer />;
}
