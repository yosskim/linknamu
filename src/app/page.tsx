import ProfileHeader from "@/components/ProfileHeader";
import LinkList from "@/components/LinkList";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <>
      {/* 글래스 카드 뒤로 비치는 은은한 빛 번짐 (장식용) */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-24 -left-20 h-72 w-72 rounded-full bg-orange-200/50 blur-3xl" />
        <div className="absolute top-1/3 -right-24 h-80 w-80 rounded-full bg-rose-200/40 blur-3xl" />
        <div className="absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-amber-100/70 blur-3xl" />
      </div>

      <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col items-center justify-center gap-12 px-7 py-16 sm:px-8">
        <ProfileHeader name={profile.name} bio={profile.bio} image={profile.image} />
        <LinkList links={profile.links} />
        <footer className="text-xs tracking-wide text-stone-400">🌳 링크나무</footer>
      </main>
    </>
  );
}
