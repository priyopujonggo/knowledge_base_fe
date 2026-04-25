<script lang="ts">
    const stats = [
        { value: "10x", label: "Faster than manual search" },
        { value: "99%", label: "Accuracy on structured docs" },
        { value: "0ms", label: "Setup time needed" },
    ];

    const recentDocs = [
        {
            name: "Q3 Financial Report.pdf",
            chunks: 24,
            time: "2m ago",
            icon: "description",
        },
        {
            name: "Product Roadmap.pdf",
            chunks: 18,
            time: "1h ago",
            icon: "map",
        },
        {
            name: "Technical Specs.md",
            chunks: 31,
            time: "3h ago",
            icon: "code",
        },
    ];
</script>

<svelte:head>
    <title>Aetheris AI - Document Assistant</title>
</svelte:head>

<!-- Hero -->
<section
    class="relative z-10 flex flex-col items-center justify-center text-center px-6 pt-32 pb-24 lg:pt-48 lg:pb-32 max-w-6xl mx-auto w-full"
>
    <div class="badge mb-8">
        <span
            class="w-1.5 h-1.5 rounded-full animate-pulse"
            style="background: var(--primary);"
        ></span>
        Next-Gen Document Intelligence
    </div>

    <h1
        class="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[1.1] mb-6 hero-title"
    >
        Chat with Your <br />
        <span class="gradient-text">Documents Instantly</span>
    </h1>

    <p
        class="text-lg md:text-xl max-w-2xl mx-auto mb-10 font-medium leading-relaxed"
        style="color: var(--on-surface-variant);"
    >
        Harness the power of RAG to query your PDFs with precision. Stop
        searching, start conversing with your knowledge base.
    </p>

    <div class="flex flex-col sm:flex-row gap-4 items-center mb-20">
        <a
            class="btn-primary px-8 py-4 rounded-full text-lg font-bold tracking-wide w-full sm:w-auto text-center"
            href="/login"
        >
            Get Started for Free
        </a>
        <a
            class="btn-outline px-8 py-4 rounded-full text-lg w-full sm:w-auto text-center flex items-center justify-center gap-2 font-medium"
            href="#features"
        >
            View Features
            <span class="material-symbols-outlined text-sm">arrow_downward</span
            >
        </a>
    </div>

    <!-- Hero Cards — ganti SVG panel -->
    <div class="w-full max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-4">
        <!-- Card 1: Chat preview -->
        <div class="hero-card col-span-1 md:col-span-2">
            <div class="hero-card-header">
                <span
                    class="material-symbols-outlined text-sm"
                    style="color: var(--primary);">chat</span
                >
                <span
                    class="text-xs font-medium"
                    style="color: var(--on-surface-variant);">Live Chat</span
                >
                <span
                    class="ml-auto w-2 h-2 rounded-full bg-green-400 animate-pulse"
                ></span>
            </div>
            <div class="hero-card-body flex flex-col gap-3 mt-4">
                <!-- AI message -->
                <div class="flex items-start gap-2">
                    <div
                        class="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                        style="background: var(--primary); color: var(--on-primary);"
                    >
                        <span class="material-symbols-outlined text-xs"
                            >auto_awesome</span
                        >
                    </div>
                    <div class="chat-bubble-ai text-xs text-left">
                        I found 3 relevant sections about Q3 revenue growth in
                        your document. The main driver was a 42% increase in
                        enterprise subscriptions...
                    </div>
                </div>
                <!-- User message -->
                <div class="flex items-start gap-2 flex-row-reverse">
                    <div
                        class="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                        style="background: var(--surface-container-high);"
                    >
                        <span
                            class="material-symbols-outlined text-xs"
                            style="color: var(--on-surface-variant);"
                            >person</span
                        >
                    </div>
                    <div class="chat-bubble-user text-xs text-right">
                        What was the revenue growth in Q3?
                    </div>
                </div>
                <!-- Typing indicator -->
                <div class="flex items-center gap-2">
                    <div
                        class="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                        style="background: var(--primary); color: var(--on-primary);"
                    >
                        <span class="material-symbols-outlined text-xs"
                            >auto_awesome</span
                        >
                    </div>
                    <div
                        class="chat-bubble-ai flex gap-1 items-center px-3 py-2"
                    >
                        <span class="typing-dot"></span>
                        <span class="typing-dot" style="animation-delay: 0.2s;"
                        ></span>
                        <span class="typing-dot" style="animation-delay: 0.4s;"
                        ></span>
                    </div>
                </div>
            </div>
            <!-- Input bar -->
            <div class="hero-input-bar mt-4">
                <span class="text-xs" style="color: var(--on-surface-variant);"
                    >Ask anything about your document...</span
                >
                <span
                    class="material-symbols-outlined text-sm"
                    style="color: var(--primary);">send</span
                >
            </div>
        </div>

        <!-- Card 2: Recent docs -->
        <div class="hero-card col-span-1 flex flex-col">
            <div class="hero-card-header">
                <span
                    class="material-symbols-outlined text-sm"
                    style="color: var(--primary);">folder_open</span
                >
                <span
                    class="text-xs font-medium"
                    style="color: var(--on-surface-variant);"
                    >Recent Documents</span
                >
            </div>
            <div class="flex flex-col gap-2 mt-4 flex-grow">
                {#each recentDocs as doc}
                    <div class="doc-item">
                        <span
                            class="material-symbols-outlined text-base flex-shrink-0"
                            style="color: var(--primary);">{doc.icon}</span
                        >
                        <div class="flex flex-col min-w-0">
                            <span
                                class="text-xs font-medium truncate"
                                style="color: var(--on-surface);"
                                >{doc.name}</span
                            >
                            <span
                                class="text-[10px]"
                                style="color: var(--on-surface-variant);"
                                >{doc.chunks} chunks · {doc.time}</span
                            >
                        </div>
                    </div>
                {/each}
            </div>
            <!-- Upload button -->
            <div class="upload-btn mt-4">
                <span class="material-symbols-outlined text-sm"
                    >upload_file</span
                >
                <span class="text-xs font-medium">Upload Document</span>
            </div>
        </div>

        <!-- Stats row -->
        {#each stats as stat}
            <div class="hero-stat-card">
                <div class="text-2xl font-black gradient-text">
                    {stat.value}
                </div>
                <div
                    class="text-xs mt-1"
                    style="color: var(--on-surface-variant);"
                >
                    {stat.label}
                </div>
            </div>
        {/each}
    </div>
</section>

<!-- Features -->
<section
    class="relative z-10 py-24 px-6 max-w-7xl mx-auto w-full"
    id="features"
>
    <div class="text-center mb-16">
        <h2
            class="text-3xl md:text-5xl font-bold tracking-tighter mb-4 section-title"
        >
            Intelligent Capabilities
        </h2>
        <p class="font-medium" style="color: var(--on-surface-variant);">
            Built for precision, security, and seamless integration.
        </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        <div class="card-animated-border group flex flex-col h-full mt-0">
            <div class="p-8 flex flex-col relative z-10 overflow-hidden">
                <div
                    class="card-glow card-glow-primary absolute top-0 right-0 w-32 h-32 rounded-bl-full pointer-events-none"
                ></div>
                <div class="feature-icon-wrap mb-6">
                    <span
                        class="material-symbols-outlined text-3xl"
                        style="color: var(--primary);">schema</span
                    >
                </div>
                <h3 class="text-xl font-bold mb-3 tracking-tight card-title">
                    Advanced RAG Pipeline
                </h3>
                <p class="text-sm leading-relaxed flex-grow card-body">
                    Experience instant retrieval with our proprietary
                    Retrieval-Augmented Generation engine. Context-aware answers
                    drawn directly from your complex document structures.
                </p>
            </div>
        </div>

        <div
            class="card-animated-border group flex flex-col h-full mt-0 md:mt-8"
        >
            <div class="p-8 flex flex-col relative z-10 overflow-hidden">
                <div
                    class="card-glow card-glow-secondary absolute top-0 right-0 w-32 h-32 rounded-bl-full pointer-events-none"
                ></div>
                <div class="feature-icon-wrap mb-6">
                    <span
                        class="material-symbols-outlined text-3xl"
                        style="color: var(--secondary);">lock</span
                    >
                </div>
                <h3 class="text-xl font-bold mb-3 tracking-tight card-title">
                    Secure PDF Vault
                </h3>
                <p class="text-sm leading-relaxed flex-grow card-body">
                    Your intellectual property remains yours. Enterprise-grade
                    encryption at rest and in transit ensures absolute privacy
                    for every uploaded document.
                </p>
            </div>
        </div>

        <div
            class="card-animated-border group flex flex-col h-full mt-0 md:mt-16"
        >
            <div class="p-8 flex flex-col relative z-10 overflow-hidden">
                <div
                    class="card-glow card-glow-primary absolute top-0 right-0 w-32 h-32 rounded-bl-full pointer-events-none"
                ></div>
                <div class="feature-icon-wrap mb-6">
                    <span
                        class="material-symbols-outlined text-3xl"
                        style="color: var(--primary);">login</span
                    >
                </div>
                <h3 class="text-xl font-bold mb-3 tracking-tight card-title">
                    Frictionless Access
                </h3>
                <p class="text-sm leading-relaxed flex-grow card-body">
                    Seamless OAuth integration. Authenticate securely via Google
                    or GitHub and begin querying your knowledge base in seconds,
                    not hours.
                </p>
            </div>
        </div>
    </div>
</section>

<!-- CTA -->
<section
    class="py-24 px-6 relative z-10 w-full max-w-4xl mx-auto text-center mt-12 cta-section"
>
    <h2 class="text-3xl font-bold tracking-tight mb-6 section-title">
        Ready to converse with your data?
    </h2>
    <a
        class="btn-outline inline-flex items-center gap-2 px-6 py-3 rounded-full transition-all"
        href="/login"
    >
        <span class="font-medium">Upload your first PDF</span>
        <span class="material-symbols-outlined" style="color: var(--primary);"
            >arrow_forward</span
        >
    </a>
</section>
