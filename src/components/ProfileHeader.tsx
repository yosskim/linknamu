type ProfileHeaderProps = {
  name: string;
  bio: string;
  image?: string;
};

export default function ProfileHeader({ name, bio, image }: ProfileHeaderProps) {
  return (
    <header className="flex flex-col items-center text-center">
      {/* 흰 테두리 + 따뜻한 그림자로 살짝 떠 있는 느낌 */}
      <div className="rounded-full bg-gradient-to-b from-white to-orange-100 p-1 shadow-[0_18px_40px_-12px_rgba(180,95,50,0.35),0_4px_10px_-4px_rgba(180,95,50,0.2)]">
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image}
            alt={`${name} 프로필 사진`}
            className="h-28 w-28 rounded-full object-cover sm:h-32 sm:w-32"
          />
        ) : (
          <div
            aria-label={`${name} 프로필 사진`}
            className="flex h-28 w-28 items-center justify-center rounded-full bg-orange-300 text-4xl font-semibold text-white sm:h-32 sm:w-32"
          >
            {name.charAt(0)}
          </div>
        )}
      </div>
      <h1 className="mt-6 text-2xl font-bold tracking-tight text-stone-900">{name}</h1>
      <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-stone-500">{bio}</p>
    </header>
  );
}
