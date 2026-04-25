<script lang="ts">
    let { children } = $props();
</script>

<!-- The background and layout wrapper -->
<div class="bg-transparent text-on-surface font-body h-screen flex overflow-hidden antialiased selection:bg-primary/30 selection:text-primary relative z-0">
    <!-- Animated Background -->
    <div class="futuristic-bg">
        <div class="nebula-layer"></div>
        <div class="particle-layer"></div>
        <div class="grid-layer"></div>
    </div>

    <!-- SideNavBar -->
    <nav class="hidden md:flex flex-col h-screen w-64 fixed left-0 top-0 z-40 bg-[#131314]/80 backdrop-blur-xl py-8 gap-4 shadow-[20px_0_40px_rgba(0,0,0,0.3)] bg-gradient-to-r from-[#201F20]/80 to-transparent font-['Inter'] text-sm font-medium tracking-wide">
        <div class="px-6 mb-8 flex flex-col items-center">
            <div class="w-16 h-16 rounded-full bg-surface-container-high mb-4 overflow-hidden border border-outline-variant/30 flex items-center justify-center">
                <span class="material-symbols-outlined text-4xl text-primary" data-icon="robot_2">robot_2</span>
            </div>
            <h2 class="text-on-surface font-bold text-lg tracking-tight">Intelligence Hub</h2>
            <p class="text-on-surface-variant text-xs">Precision Curator</p>
        </div>
        
        <ul class="flex-1 px-2 space-y-2">
            <li class="card-animated-border rounded-r-full mr-2">
                <a class="flex items-center gap-4 px-4 py-3 bg-white/5 text-[#4CD7F6] rounded-r-full shadow-[inset_4px_0_0_#4CD7F6]" href="/dashboard">
                    <span class="material-symbols-outlined text-xl" data-icon="home" style="font-variation-settings: 'FILL' 1;">home</span>
                    <span>Home</span>
                </a>
            </li>
            <li class="card-animated-border rounded-r-full mr-2">
                <a class="flex items-center gap-4 px-4 py-3 text-white/40 hover:text-white/80 hover:bg-white/5 transition-all duration-200 rounded-r-full" href="#">
                    <span class="material-symbols-outlined text-xl" data-icon="grid_view">grid_view</span>
                    <span>Library</span>
                </a>
            </li>
            <li class="card-animated-border rounded-r-full mr-2">
                <a class="flex items-center gap-4 px-4 py-3 text-white/40 hover:text-white/80 hover:bg-white/5 transition-all duration-200 rounded-r-full" href="#">
                    <span class="material-symbols-outlined text-xl" data-icon="history">history</span>
                    <span>History</span>
                </a>
            </li>
        </ul>
        
        <div class="px-6 mb-6 relative z-10">
            <button class="w-full py-3 bg-gradient-to-br from-primary to-primary-container text-on-primary-fixed font-semibold rounded-xl hover:shadow-[0_0_20px_rgba(76,215,246,0.4)] transition-all flex items-center justify-center gap-2">
                <span class="material-symbols-outlined text-sm" data-icon="upload">upload</span>
                Upload Document
            </button>
        </div>
        
        <ul class="px-2 space-y-2 mt-auto">
            <li class="card-animated-border rounded-r-full mr-2">
                <a class="flex items-center gap-4 px-4 py-3 text-white/40 hover:text-white/80 hover:bg-white/5 transition-all duration-200 rounded-r-full" href="#">
                    <span class="material-symbols-outlined text-xl" data-icon="settings">settings</span>
                    <span>Settings</span>
                </a>
            </li>
            <li class="card-animated-border rounded-r-full mr-2">
                <a class="flex items-center gap-4 px-4 py-3 text-white/40 hover:text-white/80 hover:bg-white/5 transition-all duration-200 rounded-r-full" href="#">
                    <span class="material-symbols-outlined text-xl" data-icon="help_outline">help_outline</span>
                    <span>Support</span>
                </a>
            </li>
        </ul>
    </nav>

    <!-- Main Content Area -->
    <main class="flex-1 flex flex-col md:ml-64 relative bg-transparent z-10">
        <!-- TopNavBar -->
        <header class="docked full-width top-0 sticky z-50 bg-surface/40 dark:bg-[#131314]/40 backdrop-blur-xl shadow-[0_8px_32px_rgba(76,215,246,0.04)] border-b border-white/5 flex justify-between items-center w-full px-8 h-16 max-w-[1920px] mx-auto font-['Inter'] tracking-tighter antialiased">
            <div class="flex items-center flex-1">
                <div class="relative w-full max-w-md">
                    <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-sm" data-icon="search">search</span>
                    <input class="w-full bg-surface-container-lowest/80 text-on-surface placeholder:text-on-surface-variant rounded-full py-2 pl-10 pr-4 border border-outline-variant/10 focus:outline-none focus:border-primary/50 focus:shadow-[0_0_15px_rgba(76,215,246,0.2)] transition-all text-sm backdrop-blur-sm" placeholder="Search the framework..." type="text"/>
                </div>
            </div>
            
            <nav class="hidden lg:flex items-center gap-6 mx-8">
                <a class="text-white/60 hover:text-white transition-colors hover:bg-white/5 transition-all duration-300 px-3 py-1.5 rounded-lg text-sm font-medium" href="#">Features</a>
                <a class="text-white/60 hover:text-white transition-colors hover:bg-white/5 transition-all duration-300 px-3 py-1.5 rounded-lg text-sm font-medium" href="#">Pricing</a>
                <a class="text-white/60 hover:text-white transition-colors hover:bg-white/5 transition-all duration-300 px-3 py-1.5 rounded-lg text-sm font-medium" href="#">Documentation</a>
            </nav>
            
            <div class="flex items-center gap-4">
                <button class="text-on-surface-variant hover:text-primary transition-colors scale-95 active:scale-90 transition-transform">
                    <span class="material-symbols-outlined" data-icon="light_mode">light_mode</span>
                </button>
                <button class="text-on-surface-variant hover:text-primary transition-colors scale-95 active:scale-90 transition-transform">
                    <span class="material-symbols-outlined" data-icon="account_circle">account_circle</span>
                </button>
                <button class="hidden sm:block text-sm font-medium text-white/60 hover:text-white transition-colors">Sign In</button>
                <button class="hidden sm:block px-4 py-2 bg-gradient-to-r from-primary to-primary-container text-on-primary-fixed font-semibold rounded-lg text-sm hover:shadow-[0_0_15px_rgba(76,215,246,0.4)] transition-all">Get Started</button>
            </div>
        </header>

        <!-- Dynamic Page Content Rendered Here -->
        {@render children()}
    </main>
</div>

<style>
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

    :global(.card-animated-border) {
        position: relative;
        background: rgba(42, 42, 43, 0.4);
        backdrop-filter: blur(12px);
        z-index: 1;
    }
    :global(.card-animated-border::before) {
        content: "";
        position: absolute;
        inset: -2px;
        border-radius: inherit;
        background: linear-gradient(90deg, rgba(76,215,246,0.5), transparent 40%, transparent 60%, rgba(195,192,255,0.5));
        background-size: 200% 100%;
        animation: card-border 4s linear infinite;
        z-index: -1;
        opacity: 0.8;
        pointer-events: none;
    }
    :global(.card-animated-border > div), :global(.card-animated-border > a) {
        background: rgba(28, 27, 28, 0.85);
        border-radius: inherit;
        height: 100%;
        display: block;
    }
</style>
