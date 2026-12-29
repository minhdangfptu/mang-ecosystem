import Link from "next/link";
import {
  ArrowRight,
  Download,
  Gamepad2,
  Layers,
  Users,
} from "lucide-react";

const DESTINATIONS = [
  {
    href: "/features",
    icon: Layers,
    title: "Tính năng & Chức năng",
    description:
      "Khám phá đủ 12 tính năng thực tế: AI quét ảnh giữ mẹo nhớ, luyện viết Kanji, từ điển & lịch học.",
    cta: "Xem tất cả tính năng",
  },
  {
    href: "/try-it",
    icon: Gamepad2,
    title: "Học thử tương tác",
    description:
      "Trải nghiệm trực tiếp 4 chế độ Flashcard, Trắc nghiệm, Điền từ và Ghép thẻ ngay trên trình duyệt.",
    cta: "Vào phòng học thử",
  },
  {
    href: "/download",
    icon: Download,
    title: "Tải xuống & Cài đặt",
    description:
      "Tải bản Windows mới nhất, xem trạng thái đa nền tảng và hướng dẫn cài đặt chi tiết từng bước.",
    cta: "Đi tới trang tải",
  },
  {
    href: "/about-us",
    icon: Users,
    title: "Về chúng tôi",
    description:
      "Câu chuyện hình thành MăngJP, nguyên tắc phát triển sạch sẽ và lộ trình cập nhật liên tục.",
    cta: "Đọc thêm về MăngJP",
  },
];

export function HomeOverviewCards() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#FAFAFA] dark:bg-[#0B1120]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E11D48] dark:text-[#F43F5E] mb-3">
            Khám phá MăngJP
          </p>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] dark:text-white leading-tight">
            Mỗi nội dung nằm gọn trên một trang riêng, dễ đọc và dễ tra cứu
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {DESTINATIONS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group rounded-3xl bg-white dark:bg-[#131C2E] border border-slate-200 dark:border-[#263244] hover:border-[#E11D48] dark:hover:border-[#F43F5E] p-6 flex flex-col justify-between gap-6 transition-colors"
              >
                <div>
                  <div className="w-11 h-11 rounded-2xl bg-[#FFF1F2] dark:bg-[#4C0519] text-[#E11D48] dark:text-[#FDA4AF] flex items-center justify-center mb-4 group-hover:bg-[#E11D48] group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#0F172A] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E11D48] dark:text-[#FDA4AF]">
                  <span>{item.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
