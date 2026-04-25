<script lang="ts">
    import { goto } from "$app/navigation";
    import { PUBLIC_API_URL } from "$env/static/public";

    const API_URL = PUBLIC_API_URL;

    let showEmailForm = false;
    let isLogin = true;
    let loading = false;
    let error = "";
    let email = "";
    let username = "";
    let password = "";

    async function handleSubmit() {
        loading = true;
        error = "";
        try {
            const endpoint = isLogin ? "/api/auth/login" : "/api/auth/register";
            const body: Record<string, string> = { email, password };
            if (!isLogin) body.username = username;
            const res = await fetch(`${API_URL}${endpoint}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body),
            });
            const data = await res.json();
            if (!res.ok) {
                error = data.detail || "Terjadi kesalahan";
                return;
            }
            localStorage.setItem("access_token", data.access_token);
            goto("/dashboard");
        } catch {
            error = "Gagal terhubung ke server";
        } finally {
            loading = false;
        }
    }
</script>

<svelte:head>
    <title>{isLogin ? "Login" : "Register"} - Aetheris AI</title>
</svelte:head>

<div class="bg-background text-on-surface font-body h-screen flex flex-col md:flex-row overflow-hidden antialiased relative selection:bg-primary/30 selection:text-primary z-10 w-full">
    <!-- Animated Background -->
    <div class="futuristic-bg">
        <div class="nebula-layer"></div>
        <div class="particle-layer"></div>
        <div class="grid-layer"></div>
    </div>
    
    <!-- Left Visual Panel -->
    <div class="hidden md:flex md:w-1/2 h-full relative z-10">
        <!-- AI Visualization Image Placeholder with dynamic animation -->
        <img alt="Neural Network Visualization" class="absolute inset-0 w-full h-full object-cover object-center opacity-80 mix-blend-screen animate-pulse-slow" data-alt="abstract digital visualization of glowing blue neural pathways and interconnected data nodes floating in a deep dark ambient space" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHG_xn6r2d2GFh-3K7NVMt-1K1sFSV0_8PdUch0HxOrANFkeQAGtcq_c-fDfQ_96iTSeaDYJwJJxaU1Day6l1nebOb2zcepcSzVMzQEXQEC51XSFcL_Od08UMpW-65NbLXSr_FX3Cx4fCBv-bGi8SqSgra8qtm2pylEG836Htr1kNQFpRe3CH4UVZ1fIGvcwR3UtoiOSXzD0tkFdr-8QkalrmCK2ir4_No-LjndfknkwgyedNj5wa-08dHBlOyww2bMoFcoOnvLSc"/>
        <!-- Gradient Overlay to blend with background -->
        <div class="absolute inset-0 bg-gradient-to-r from-transparent to-background/90"></div>
        <div class="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
        <!-- Branding Overlay -->
        <div class="absolute bottom-12 left-12 z-10 flex flex-col gap-4 max-w-md">
            <h1 class="text-3xl font-black tracking-tighter text-[#4CD7F6] uppercase">Aetheris AI</h1>
            <p class="text-on-surface-variant font-medium text-lg leading-relaxed">The Digital Curator. Navigate complex document ecosystems with precision intelligence.</p>
        </div>
    </div>
    
    <!-- Right Login Panel -->
    <div class="w-full md:w-1/2 h-full flex items-center justify-center p-6 lg:p-16 relative z-10">
        <!-- Ambient Glow behind modal -->
        <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-primary/5 blur-[80px] rounded-full pointer-events-none"></div>
        
        <!-- Glassmorphism Login Modal with Flowing Border -->
        <div class="w-full max-w-md card-animated-border shadow-[0_8px_32px_rgba(195,192,255,0.04)]">
            <div class="p-8 lg:p-12 relative flex flex-col">
                <!-- Header -->
                <div class="mb-10 text-center relative z-10">
                    <h2 class="text-3xl font-bold text-on-surface tracking-tighter mb-2">
                        {isLogin ? "Welcome Back" : "Create Account"}
                    </h2>
                    <p class="text-on-surface-variant font-medium">
                        {isLogin
                            ? "Access your intelligence hub."
                            : "Start your AI journey today."}
                    </p>
                </div>

                {#if !showEmailForm}
                    <div class="flex flex-col gap-3 relative z-10">
                        <a href="{API_URL}/api/auth/google" class="login-btn">
                            <svg
                                class="w-5 h-5 flex-shrink-0"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                                    fill="#4285F4"
                                />
                                <path
                                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                                    fill="#34A853"
                                />
                                <path
                                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                                    fill="#FBBC05"
                                />
                                <path
                                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                                    fill="#EA4335"
                                />
                            </svg>
                            <span class="font-semibold login-btn-text"
                                >Continue with Google</span
                            >
                        </a>
                        <a href="{API_URL}/api/auth/github" class="login-btn">
                            <svg
                                class="w-5 h-5 flex-shrink-0"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                style="color: var(--on-surface);"
                            >
                                <path
                                    fill-rule="evenodd"
                                    clip-rule="evenodd"
                                    d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.379.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.416 22 12c0-5.523-4.477-10-10-10z"
                                />
                            </svg>
                            <span class="font-semibold login-btn-text"
                                >Continue with GitHub</span
                            >
                        </a>
                        <div class="flex items-center gap-3 my-1">
                            <div
                                class="flex-1 h-px"
                                style="background: color-mix(in srgb, var(--outline-variant) 30%, transparent);"
                            ></div>
                            <span
                                class="text-xs"
                                style="color: var(--on-surface-variant);"
                                >or</span
                            >
                            <div
                                class="flex-1 h-px"
                                style="background: color-mix(in srgb, var(--outline-variant) 30%, transparent);"
                            ></div>
                        </div>
                        <button
                            onclick={() => (showEmailForm = true)}
                            class="login-btn"
                        >
                            <span
                                class="material-symbols-outlined text-base flex-shrink-0"
                                style="color: var(--on-surface-variant);"
                                >mail</span
                            >
                            <span class="font-semibold login-btn-text"
                                >Continue with Email</span
                            >
                        </button>
                    </div>
                {:else}
                    <div class="flex flex-col gap-3 relative z-10">
                        {#if error}
                            <div class="error-banner">
                                <span class="material-symbols-outlined text-sm"
                                    >error</span
                                >
                                {error}
                            </div>
                        {/if}

                        {#if !isLogin}
                            <div class="input-group">
                                <label class="input-label">Username</label>
                                <input
                                    type="text"
                                    bind:value={username}
                                    placeholder="johndoe"
                                    class="auth-input"
                                />
                            </div>
                        {/if}

                        <div class="input-group">
                            <label class="input-label">Email</label>
                            <input
                                type="email"
                                bind:value={email}
                                placeholder="you@example.com"
                                class="auth-input"
                            />
                        </div>

                        <div class="input-group">
                            <label class="input-label">Password</label>
                            <input
                                type="password"
                                bind:value={password}
                                placeholder="••••••••"
                                class="auth-input"
                            />
                        </div>

                        <button
                            onclick={handleSubmit}
                            disabled={loading}
                            class="btn-submit"
                        >
                            {#if loading}<span
                                    class="material-symbols-outlined text-base spin-icon"
                                    >progress_activity</span
                                >{/if}
                            {isLogin ? "Sign In" : "Create Account"}
                        </button>

                        <p
                            class="text-center text-xs"
                            style="color: var(--on-surface-variant);"
                        >
                            {isLogin
                                ? "Don't have an account?"
                                : "Already have an account?"}
                            <button
                                onclick={() => {
                                    isLogin = !isLogin;
                                    error = "";
                                }}
                                class="toggle-btn"
                            >
                                {isLogin ? "Register" : "Sign In"}
                            </button>
                        </p>
                        <button
                            onclick={() => {
                                showEmailForm = false;
                                error = "";
                            }}
                            class="back-btn"
                        >
                            ← Back to other options
                        </button>
                    </div>
                {/if}

                <p
                    class="mt-6 text-center text-xs"
                    style="color: color-mix(in srgb, var(--on-surface-variant) 60%, transparent);"
                >
                    By continuing, you agree to our
                    <a
                        href="#"
                        class="hover:underline"
                        style="color: var(--primary);">Terms</a
                    >
                    and
                    <a
                        href="#"
                        class="hover:underline"
                        style="color: var(--primary);">Privacy Policy</a
                    >
                </p>
            </div>
        </div>
    </div>
</div>

<style>
    @keyframes spin {
        to {
            transform: rotate(360deg);
        }
    }

    @keyframes pulse-slow {
        0%, 100% { opacity: 1; }
        50% { opacity: .5; }
    }
    @keyframes nebula-drift {
        0% { transform: scale(1) translate(0, 0); }
        100% { transform: scale(1.1) translate(-2%, -2%); }
    }
    @keyframes particle-float {
        0% { transform: translateY(0) scale(1); }
        100% { transform: translateY(-20px) scale(1.05); }
    }
    @keyframes card-border {
        0% { background-position: 0% 0%; }
        100% { background-position: 200% 0%; }
    }

    .animate-pulse-slow {
        animation: pulse-slow 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
    }

    .card-animated-border {
        position: relative;
        border-radius: 0.75rem;
        background: rgba(42, 42, 43, 0.4);
        backdrop-filter: blur(12px);
    }
    .card-animated-border::before {
        content: "";
        position: absolute;
        inset: -2px;
        border-radius: 0.85rem;
        background: linear-gradient(90deg, rgba(76,215,246,0.5), transparent 40%, transparent 60%, rgba(195,192,255,0.5));
        background-size: 200% 100%;
        animation: card-border 4s linear infinite;
        z-index: -1;
        opacity: 0.8;
    }
    .card-animated-border > div {
        background: rgba(28, 27, 28, 0.85);
        border-radius: 0.75rem;
        height: 100%;
    }

    .futuristic-bg {
        position: fixed;
        inset: 0;
        z-index: 0;
        pointer-events: none;
        overflow: hidden;
        background: #131314;
    }
    .nebula-layer {
        position: absolute;
        inset: -10%;
        width: 120%;
        height: 120%;
        background-image: 
            radial-gradient(circle at 20% 30%, rgba(76, 215, 246, 0.15) 0%, transparent 40%),
            radial-gradient(circle at 80% 70%, rgba(195, 192, 255, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 50% 50%, rgba(6, 182, 212, 0.05) 0%, transparent 60%);
        filter: blur(60px);
        animation: nebula-drift 30s ease-in-out infinite alternate;
    }
    .particle-layer {
        position: absolute;
        inset: 0;
        background-image: 
            radial-gradient(circle at center, rgba(255,255,255,0.8) 0, rgba(255,255,255,0) 1px),
            radial-gradient(circle at center, rgba(76,215,246,0.6) 0, rgba(76,215,246,0) 1.5px);
        background-size: 100px 100px, 150px 150px;
        background-position: 0 0, 50px 50px;
        opacity: 0.4;
        animation: particle-float 20s ease-in-out infinite alternate;
    }
    .grid-layer {
        position: absolute;
        inset: 0;
        background-image: 
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
        background-size: 40px 40px;
        transform: perspective(500px) rotateX(60deg) scale(2);
        transform-origin: bottom;
        opacity: 0.3;
    }

    /* ── Buttons & Inputs ── */
    .login-btn {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.75rem;
        padding: 0.8rem 1rem;
        border-radius: 0.75rem;
        border: 1px solid
            color-mix(in srgb, var(--outline-variant) 40%, transparent);
        background: color-mix(
            in srgb,
            var(--surface-container) 50%,
            transparent
        );
        backdrop-filter: blur(12px);
        text-decoration: none;
        cursor: pointer;
        transition: all 0.3s ease;
    }
    .login-btn:hover {
        border-color: color-mix(in srgb, var(--primary) 40%, transparent);
        background: color-mix(
            in srgb,
            var(--surface-container) 70%,
            transparent
        );
        box-shadow: 0 0 20px color-mix(in srgb, var(--primary) 8%, transparent);
        transform: translateY(-1px);
    }
    .login-btn-text {
        color: var(--on-surface);
        font-size: 0.875rem;
        transition: color 0.2s;
    }
    .login-btn:hover .login-btn-text {
        color: var(--primary);
    }

    .input-group {
        display: flex;
        flex-direction: column;
        gap: 0.375rem;
    }
    .input-label {
        font-size: 0.75rem;
        font-weight: 600;
        color: var(--on-surface-variant);
        letter-spacing: 0.05em;
    }

    .auth-input {
        width: 100%;
        padding: 0.75rem 1rem;
        border-radius: 0.625rem;
        border: 1px solid
            color-mix(in srgb, var(--outline-variant) 50%, transparent);
        background: color-mix(
            in srgb,
            var(--surface-container) 40%,
            transparent
        );
        color: var(--on-surface);
        font-size: 0.875rem;
        backdrop-filter: blur(8px);
        transition:
            border-color 0.2s,
            box-shadow 0.2s;
        outline: none;
    }
    .auth-input::placeholder {
        color: color-mix(in srgb, var(--on-surface-variant) 50%, transparent);
    }
    .auth-input:focus {
        border-color: color-mix(in srgb, var(--primary) 60%, transparent);
        box-shadow: 0 0 0 3px
            color-mix(in srgb, var(--primary) 10%, transparent);
    }

    .btn-submit {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        padding: 0.8rem;
        border-radius: 0.625rem;
        border: none;
        background: linear-gradient(
            to right,
            var(--primary),
            var(--primary-container)
        );
        color: var(--on-primary);
        font-weight: 700;
        font-size: 0.875rem;
        cursor: pointer;
        transition: all 0.2s;
        margin-top: 0.25rem;
        box-shadow: 0 0 20px color-mix(in srgb, var(--primary) 30%, transparent);
    }
    .btn-submit:hover:not(:disabled) {
        transform: translateY(-1px);
        box-shadow: 0 0 30px color-mix(in srgb, var(--primary) 50%, transparent);
    }
    .btn-submit:disabled {
        opacity: 0.7;
        cursor: not-allowed;
    }

    .toggle-btn {
        color: var(--primary);
        background: none;
        border: none;
        cursor: pointer;
        font-weight: 600;
        margin-left: 4px;
        font-size: 0.75rem;
    }
    .back-btn {
        color: var(--on-surface-variant);
        background: none;
        border: none;
        cursor: pointer;
        font-size: 0.75rem;
        text-align: center;
        margin-top: 0.25rem;
    }
    .back-btn:hover {
        color: var(--on-surface);
    }

    .error-banner {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.625rem 0.875rem;
        border-radius: 0.5rem;
        background: color-mix(in srgb, #ff4444 10%, transparent);
        border: 1px solid color-mix(in srgb, #ff4444 30%, transparent);
        color: #ff6666;
        font-size: 0.8rem;
    }

    .spin-icon {
        animation: spin 1s linear infinite;
    }
</style>
