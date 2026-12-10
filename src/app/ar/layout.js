import { IBM_Plex_Sans_Arabic } from "next/font/google";

const ibmPlexSansArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700"],
});

export default function ArabicLayout({ children }) {
  return (
    <div
      dir="rtl"
      lang="ar"
      className={`${ibmPlexSansArabic.variable} ${ibmPlexSansArabic.className}`}
    >
      {children}
    </div>
  );
}
