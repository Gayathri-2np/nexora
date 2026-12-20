export default function Loading() {
  return (
    <div className="bg-[#FBFBFE] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center gap-4">
        <div
          className="h-10 w-10 rounded-full border-3 border-[#DCE2EE] border-t-[#1F6FEB] animate-spin"
          aria-hidden="true"
        />
        <p className="font-mono text-xs uppercase tracking-widest text-[#5F6676]">
          Loading NEXORA...
        </p>
      </div>
    </div>
  );
}
