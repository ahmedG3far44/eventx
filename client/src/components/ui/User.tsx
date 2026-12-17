import type { UserType } from "@/contexts/AuthProvider";

const User = ({ user }: { user: UserType }) => {
  const name = user?.name || "User";
  const placeholder = `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=e5e7eb&color=374151&size=64`;
  const src = user?.profileImage?.trim() ? user.profileImage : placeholder;

  return (
    <div className="flex items-center space-x-2">
      <img
        className="w-8 h-8 rounded-full overflow-hidden object-cover bg-zinc-200"
        src={src}
        alt={name}
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = placeholder;
        }}
      />
      <h2 className="text-sm">{name}</h2>
    </div>
  );
};

export default User;
