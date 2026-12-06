type LinkCardProps = {
  title: string;
  url: string;
  count: number;
  onClick?: () => void;
};

export default function LinkCard({ title, url, count, onClick }: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className="relative block w-full rounded-3xl border border-white/70 bg-white/45 px-16 py-[18px] text-center text-[15px] font-medium text-stone-700 shadow-[0_8px_24px_-12px_rgba(160,90,50,0.25)] backdrop-blur-xl transition duration-300 ease-out hover:-translate-y-px hover:bg-white/65 hover:shadow-[0_12px_28px_-12px_rgba(160,90,50,0.3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-300 active:translate-y-0"
    >
      {title}
      <span
        aria-label={`클릭 ${count.toLocaleString("ko-KR")}회`}
        className="absolute top-1/2 right-6 -translate-y-1/2 text-xs font-normal tabular-nums text-stone-400"
      >
        {count.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}
