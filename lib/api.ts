import { User } from "@/types/user";
import { Post } from "@/types/post";

export async function getUsers(): Promise<User[]> {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!res.ok) {
        throw new Error("Failed to fetch users");
    }

    return res.json();
}

export async function getPosts(userId: string): Promise<Post[]> {
    const res = await fetch(
        `https://jsonplaceholder.typicode.com/posts?userId=${userId}`
    );

    if (!res.ok) {
        throw new Error("Failed to fetch posts");
    }

    return res.json();
}