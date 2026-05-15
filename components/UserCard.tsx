import Link from "next/link";
import { User } from "@/types/user";

type UserCardProps = {
  user: User;
};

export default function UserCard({ user }: UserCardProps) {
  return (
    <div className="border rounded-xl p-4 shadow-sm">
      <h2 className="text-lg font-semibold">{user.name}</h2>
      <p className="text-gray-600">{user.email}</p>
      <p className="text-gray-500">{user.company.name}</p>

      <Link
        href={`/users/${user.id}`}
        className="inline-block mt-3 text-blue-600"
      >
        View Posts
      </Link>
    </div>
  );
}