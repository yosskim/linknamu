type ProfileHeaderProps = {
  name: string;
  bio: string;
  image?: string;
};

export default function ProfileHeader({ name, bio, image }: ProfileHeaderProps) {
  return (
    <header className="flex flex-col items-center text-center">
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image}
          alt={`${name} 프로필 사진`}
          className="h-28 w-28 rounded-full object-cover ring-4 ring-white shadow-md sm:h-32 sm:w-32"
        />
      ) : (
        <div
          aria-label={`${name} 프로필 사진`}
          className="flex h-28 w-28 items-center justify-center rounded-full bg-emerald-500 text-4xl font-bold text-white ring-4 ring-white shadow-md sm:h-32 sm:w-32"
        >
          {name.charAt(0)}
        </div>
      )}
      <h1 className="mt-5 text-2xl font-bold">{name}</h1>
      <p className="mt-1 text-sm text-gray-600 sm:text-base">{bio}</p>
    </header>
  );
}
