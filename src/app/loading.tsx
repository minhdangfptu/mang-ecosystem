export default function Loading() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#0B1120] flex flex-col">
      <div className="h-[2px] w-full bg-[#E11D48] dark:bg-[#F43F5E] animate-pulse" />
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="h-4 w-28 rounded-full bg-slate-200 dark:bg-[#1E293B] animate-pulse mb-4" />
        <div className="h-10 w-2/3 max-w-xl rounded-2xl bg-slate-200 dark:bg-[#1E293B] animate-pulse mb-3" />
        <div className="h-5 w-1/2 max-w-md rounded-xl bg-slate-100 dark:bg-[#131C2E] animate-pulse" />
      </div>
    </div>
  );
}
