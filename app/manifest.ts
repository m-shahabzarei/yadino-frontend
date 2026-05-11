import type {MetadataRoute} from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "یادینو",
    short_name: "یادینو",
    description: "پلتفرم هوش مصنوعی آموزشی برای تولید محتوا، طراحی درس، فلش‌کارت، ارائه، تصویر، ویدیو و ساخت چت‌بات اختصاصی.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#6366F1",
    lang: "fa",
    dir: "rtl",
  };
}
