<script lang="ts">
    import { theme, toggleTheme } from "$lib/stores/theme";
</script>

<nav class="navbar backdrop-blur-xl top-0 sticky z-50">
    <div
        class="flex justify-between items-center w-full px-8 h-16 max-w-[1920px] mx-auto"
    >
        <div class="flex items-center gap-8">
            <a class="nav-brand" href="/">Aetheris AI</a>
            <div class="hidden md:flex gap-6 items-center">
                <a class="nav-link" href="#features">Features</a>
                <a class="nav-link" href="#pricing">Pricing</a>
                <a class="nav-link" href="#docs">Documentation</a>
            </div>
        </div>
        <div class="flex items-center gap-4">
            <button
                aria-label="Toggle theme"
                onclick={toggleTheme}
                class="theme-toggle"
            >
                <span class="material-symbols-outlined text-xl">
                    {$theme === "dark" ? "light_mode" : "dark_mode"}
                </span>
            </button>
            <a class="nav-signin hidden sm:block" href="/login">Sign In</a>
            <a class="btn-primary px-4 py-2 rounded-full text-sm" href="/login">
                Get Started
            </a>
        </div>
    </div>
</nav>
