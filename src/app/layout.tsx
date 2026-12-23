import type { Metadata } from "next";
import { Be_Vietnam_Pro, Noto_Sans_JP } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-be-vietnam-pro",
  display: "swap",
});

const notoSansJp = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-noto-sans-jp",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MăngJP — Ứng dụng học tiếng Nhật thông minh tích hợp AI miễn phí",
  description:
    "Chụp ảnh bài học để AI tự tạo flashcard kèm bộ thủ & mẹo nhớ, luyện 5 chế độ tương tác và ghi nhớ lâu dài nhờ nhắc ôn thông minh trên Windows & Android.",
  openGraph: {
    title: "MăngJP — Học tiếng Nhật thông minh cùng AI miễn phí",
    description:
      "Chụp ảnh sách vở → AI tự tách từ vựng & mẹo nhớ Kanji → Luyện Flashcard, Quiz, Ghép thẻ & nhắc ôn tự động trên Windows và Android.",
    locale: "vi_VN",
    type: "website",
  },
};

const themeScript = `(function(){try{var t=localStorage.getItem('mangjp-theme');var d=t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(d){document.documentElement.classList.add('dark');}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      suppressHydrationWarning
      className={`${beVietnamPro.variable} ${notoSansJp.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans antialiased bg-[#FAFAFA] dark:bg-[#0B1120] text-[#0F172A] dark:text-[#F8FAFC] selection:bg-[#FFE4E6] selection:text-[#BE123C] dark:selection:bg-[#4C0519] dark:selection:text-[#FDA4AF]">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
