"use client";

import { useEffect, useState } from "react";
import { getUsers } from "@/lib/api";
import { User } from "@/types/user";
import UserCard from "@/components/UserCard";
import SearchBar from "@/components/SearchBar";

export default function Home() {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState("");
  const [apiIsLoading, setApiIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchUsers() {
      setApiIsLoading(true);

      try {
        const data = await getUsers();
        setUsers(data);
      } catch {
        setError("Something went wrong");
      } finally {
        setApiIsLoading(false);
      }
    }

    fetchUsers();
  }, []);

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Users Dashboard</h1>

      <SearchBar value={search} onChange={setSearch} />

      {apiIsLoading && <p>Loading users...</p>}
      {error && <p>{error}</p>}

      {!apiIsLoading && !error && (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredUsers.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      )}
    </main>
  );
}