import { writable } from 'svelte/store';
import { browser } from '$app/environment';

type Theme = 'dark' | 'light';

const getInitialTheme = (): Theme => {
    if (browser) {
        return (localStorage.getItem('theme') as Theme) ?? 'dark';
    }
    return 'dark';
};

export const theme = writable<Theme>(getInitialTheme());

export function toggleTheme() {
    theme.update(current => {
        const next = current === 'dark' ? 'light' : 'dark';
        if (browser) {
            localStorage.setItem('theme', next);
            document.documentElement.classList.remove('dark', 'light');
            document.documentElement.classList.add(next);
        }
        return next;
    });
}