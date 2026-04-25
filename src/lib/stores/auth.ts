import { writable } from 'svelte/store';

interface User {
    id: number;
    email: string;
    username: string;
    avatar_url: string;
}

export const user = writable<User | null>(null);
export const token = writable<string | null>(null);

export function getToken(): string | null {
    if (typeof window !== 'undefined') {
        return localStorage.getItem('access_token');
    }
    return null;
}

export function logout() {
    localStorage.removeItem('access_token');
    user.set(null);
    token.set(null);
}