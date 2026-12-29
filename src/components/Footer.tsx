import { RELEASE_PAGE_URL, RELEASE_VERSION } from "@/data/releases";

export function Footer() {
  return (
    <footer className="bg-white dark:bg-[#0B1120] border-t border-slate-200/80 dark:border-[#263244]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="flex flex-col gap-3">
            <img
              src="/brand/mangjp-lockup-horizontal-color.svg"
              alt="MăngJP"
              className="h-7 w-auto self-start dark:hidden"
            />
            <div className="hidden dark:flex items-center gap-2.5 self-start">
              <img
                src="/brand/mangjp-symbol-color-tile.svg"
                alt=""
                className="h-7 w-auto rounded-lg"
              />
              <span className="text-lg font-extrabold tracking-tight text-white">
                MăngJP
              </span>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm leading-relaxed">
              Ứng dụng học tiếng Nhật thông minh tích hợp AI hoàn toàn miễn phí,
              thuộc hệ sinh thái Măng Định Ecosystems.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 sm:gap-x-8 gap-y-3 text-sm font-medium text-slate-600 dark:text-slate-300">
            <a href="#tinh-nang" className="hover:text-[#E11D48] dark:hover:text-[#FDA4AF] transition-colors">
              Tính năng
            </a>
            <a href="#hoc-thu" className="hover:text-[#E11D48] dark:hover:text-[#FDA4AF] transition-colors">
              Học thử
            </a>
            <a href="#da-nen-tang" className="hover:text-[#E11D48] dark:hover:text-[#FDA4AF] transition-colors">
              Đa nền tảng
            </a>
            <a href="#ve-chung-toi" className="hover:text-[#E11D48] dark:hover:text-[#FDA4AF] transition-colors">
              Về chúng tôi
            </a>
            <a
              href={RELEASE_PAGE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#E11D48] dark:hover:text-[#FDA4AF] transition-colors"
            >
              Tải {RELEASE_VERSION}
            </a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-100 dark:border-[#263244] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 dark:text-slate-500">
          <span>© 2026 MăngJP · Măng Định Ecosystems.</span>
          <span>Phiên bản {RELEASE_VERSION} · Windows &amp; Android</span>
        </div>
      </div>
    </footer>
  );
}
