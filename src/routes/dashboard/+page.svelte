<svelte:head>
    <title>Ethereal AI - Main Dashboard</title>
</svelte:head>

<!-- Two Panel Layout (Chat + Docs) -->
<div class="flex-1 flex overflow-hidden">
    <!-- Center Panel: Chat Interface -->
    <section class="flex-1 flex flex-col bg-surface-container-low/40 backdrop-blur-md relative border-r border-white/5">
        <!-- Chat History Scroll -->
        <div class="flex-1 overflow-y-auto p-8 space-y-8 no-scrollbar relative">
            <!-- Ambient Glow Background Element -->
            <div class="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>
            
            <!-- AI Message -->
            <div class="flex items-start gap-4 max-w-4xl mx-auto relative z-10">
                <div class="w-10 h-10 rounded-full bg-surface-container-high border border-outline-variant/30 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(76,215,246,0.1)]">
                    <span class="material-symbols-outlined text-primary text-xl" data-icon="smart_toy">smart_toy</span>
                </div>
                <div class="space-y-3 pt-1">
                    <p class="text-on-surface text-base leading-relaxed">
                        I've analyzed the recent financial reports. The projected growth in the Q3 document suggests a strong upward trend, particularly in the renewable energy sector.
                    </p>
                    <div class="flex flex-wrap gap-2 mt-2">
                        <button class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary-fixed-dim/10 text-primary border border-primary/20 text-xs font-medium tracking-wide hover:bg-primary-fixed-dim/20 transition-colors uppercase">
                            <span class="material-symbols-outlined text-[14px]" data-icon="description">description</span>
                            Q3_Earnings_Report.pdf (Pg 12)
                        </button>
                        <button class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-secondary-fixed-dim/10 text-secondary border border-secondary/20 text-xs font-medium tracking-wide hover:bg-secondary-fixed-dim/20 transition-colors uppercase">
                            <span class="material-symbols-outlined text-[14px]" data-icon="description">description</span>
                            Sector_Analysis_2024.pdf
                        </button>
                    </div>
                </div>
            </div>
            
            <!-- User Message -->
            <div class="flex items-start gap-4 max-w-4xl mx-auto flex-row-reverse relative z-10">
                <div class="w-10 h-10 rounded-full bg-surface-container-highest border border-outline-variant/20 flex items-center justify-center shrink-0">
                    <span class="material-symbols-outlined text-on-surface-variant text-xl" data-icon="person">person</span>
                </div>
                <div class="card-animated-border rounded-2xl rounded-tr-sm max-w-[80%]">
                    <div class="p-4 border border-white/5 shadow-[0_4px_20px_rgba(0,0,0,0.2)]">
                        <p class="text-on-surface text-base">What are the main risk factors mentioned in those reports regarding supply chain delays?</p>
                    </div>
                </div>
            </div>
            
            <!-- AI Message -->
            <div class="flex items-start gap-4 max-w-4xl mx-auto relative z-10">
                <div class="w-10 h-10 rounded-full bg-surface-container-high border border-outline-variant/30 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(76,215,246,0.1)]">
                    <span class="material-symbols-outlined text-primary text-xl" data-icon="smart_toy">smart_toy</span>
                </div>
                <div class="space-y-3 pt-1">
                    <p class="text-on-surface text-base leading-relaxed">
                        The primary risk factors regarding supply chain delays identified in the provided documents are:
                    </p>
                    <ul class="list-disc list-outside ml-5 text-on-surface-variant space-y-2">
                        <li><strong>Raw Material Shortages:</strong> Specifically rare earth metals needed for the new battery tech.</li>
                        <li><strong>Geopolitical Instability:</strong> Impacting shipping routes in the South China Sea.</li>
                    </ul>
                    <div class="flex flex-wrap gap-2 mt-3">
                        <button class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary-fixed-dim/10 text-primary border border-primary/20 text-xs font-medium tracking-wide hover:bg-primary-fixed-dim/20 transition-colors uppercase">
                            <span class="material-symbols-outlined text-[14px]" data-icon="description">description</span>
                            Risk_Assessment_V2.pdf (Pg 4)
                        </button>
                    </div>
                </div>
            </div>
        </div>
        
        <!-- Input Area -->
        <div class="p-6 bg-gradient-to-t from-surface-dim/80 to-transparent relative z-20">
            <div class="max-w-4xl mx-auto relative card-animated-border rounded-2xl">
                <div class="absolute -inset-0.5 bg-gradient-to-r from-primary/30 to-secondary/30 rounded-2xl blur opacity-30 pointer-events-none"></div>
                <div class="relative rounded-2xl border border-outline-variant/20 focus-within:border-primary/50 transition-colors shadow-[0_8px_32px_rgba(0,0,0,0.4)] flex items-end p-2">
                    <button class="p-3 text-on-surface-variant hover:text-primary transition-colors shrink-0">
                        <span class="material-symbols-outlined" data-icon="add_circle">add_circle</span>
                    </button>
                    <textarea class="w-full bg-transparent text-on-surface placeholder:text-on-surface-variant/50 border-none focus:ring-0 resize-none py-3 px-2 max-h-32 text-base font-body leading-relaxed" placeholder="Ask Ethereal AI about your documents..." rows="1"></textarea>
                    <button class="p-3 text-primary hover:text-primary-container transition-colors shrink-0">
                        <span class="material-symbols-outlined" data-icon="send" style="font-variation-settings: 'FILL' 1;">send</span>
                    </button>
                </div>
                <div class="h-0.5 w-full bg-gradient-to-r from-transparent via-primary to-transparent opacity-50 absolute bottom-0 left-0 rounded-b-2xl pointer-events-none"></div>
            </div>
            <p class="text-center text-on-surface-variant/40 text-xs mt-3 uppercase tracking-widest font-label">Ethereal Intelligence Framework v2.4</p>
        </div>
    </section>
    
    <!-- Right Panel: Documents -->
    <aside class="w-80 bg-surface-dim/40 backdrop-blur-md flex flex-col border-l border-white/5 relative z-10 hidden xl:flex">
        <div class="p-6 border-b border-white/5 bg-surface-container-low/50">
            <h3 class="text-lg font-bold text-on-surface mb-1 tracking-tight">Active Corpus</h3>
            <p class="text-xs text-on-surface-variant uppercase tracking-widest">4 Documents Loaded</p>
            <button class="w-full mt-6 py-3 bg-primary/10 border border-primary/30 text-primary font-semibold rounded-xl hover:bg-primary/20 hover:shadow-[0_0_15px_rgba(76,215,246,0.2)] transition-all flex items-center justify-center gap-2 text-sm">
                <span class="material-symbols-outlined text-sm" data-icon="add">add</span>
                Ingest New Data
            </button>
        </div>
        
        <div class="flex-1 overflow-y-auto p-4 no-scrollbar">
            <!-- Doc Item: Ready -->
            <div class="card-animated-border rounded-xl mb-3">
                <div class="border border-white/5 rounded-xl p-4 hover:bg-surface-container-high transition-colors cursor-pointer group relative overflow-hidden">
                    <!-- Ghost edge highlight -->
                    <div class="absolute left-0 top-0 bottom-0 w-1 bg-primary opacity-0 group-hover:opacity-100 transition-opacity shadow-[0_0_10px_rgba(76,215,246,0.8)]"></div>
                    <div class="flex items-start gap-3">
                        <div class="w-8 h-8 rounded bg-primary/10 flex items-center justify-center shrink-0">
                            <span class="material-symbols-outlined text-primary text-sm" data-icon="picture_as_pdf">picture_as_pdf</span>
                        </div>
                        <div class="flex-1 min-w-0">
                            <h4 class="text-sm font-medium text-on-surface truncate group-hover:text-primary transition-colors">Q3_Earnings_Report.pdf</h4>
                            <div class="flex items-center gap-2 mt-1">
                                <span class="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_5px_rgba(76,215,246,0.8)]"></span>
                                <span class="text-xs text-on-surface-variant uppercase tracking-wider">Ready</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- Doc Item: Processing -->
            <div class="card-animated-border rounded-xl mb-3">
                <div class="border border-white/5 rounded-xl p-4 cursor-wait relative overflow-hidden">
                    <!-- Progress bar background -->
                    <div class="absolute bottom-0 left-0 h-0.5 bg-secondary/20 w-full"></div>
                    <!-- Progress bar active -->
                    <div class="absolute bottom-0 left-0 h-0.5 bg-secondary w-2/3 shadow-[0_0_8px_rgba(195,192,255,0.6)] animate-pulse"></div>
                    <div class="flex items-start gap-3 opacity-70">
                        <div class="w-8 h-8 rounded bg-surface-bright flex items-center justify-center shrink-0">
                            <span class="material-symbols-outlined text-on-surface-variant text-sm animate-spin" data-icon="sync">sync</span>
                        </div>
                        <div class="flex-1 min-w-0">
                            <h4 class="text-sm font-medium text-on-surface truncate">Global_Market_Trends_2025.pdf</h4>
                            <div class="flex items-center gap-2 mt-1">
                                <span class="text-xs text-secondary uppercase tracking-wider">Embedding... 66%</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- Doc Item: Ready -->
            <div class="card-animated-border rounded-xl mb-3">
                <div class="border border-white/5 rounded-xl p-4 hover:bg-surface-container-high transition-colors cursor-pointer group relative overflow-hidden">
                    <div class="absolute left-0 top-0 bottom-0 w-1 bg-primary opacity-0 group-hover:opacity-100 transition-opacity shadow-[0_0_10px_rgba(76,215,246,0.8)]"></div>
                    <div class="flex items-start gap-3">
                        <div class="w-8 h-8 rounded bg-primary/10 flex items-center justify-center shrink-0">
                            <span class="material-symbols-outlined text-primary text-sm" data-icon="picture_as_pdf">picture_as_pdf</span>
                        </div>
                        <div class="flex-1 min-w-0">
                            <h4 class="text-sm font-medium text-on-surface truncate group-hover:text-primary transition-colors">Risk_Assessment_V2.pdf</h4>
                            <div class="flex items-center gap-2 mt-1">
                                <span class="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_5px_rgba(76,215,246,0.8)]"></span>
                                <span class="text-xs text-on-surface-variant uppercase tracking-wider">Ready</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- Doc Item: Error -->
            <div class="card-animated-border rounded-xl mb-3">
                <div class="bg-error-container/10 border border-error/20 rounded-xl p-4 cursor-not-allowed">
                    <div class="flex items-start gap-3">
                        <div class="w-8 h-8 rounded bg-error/10 flex items-center justify-center shrink-0">
                            <span class="material-symbols-outlined text-error text-sm" data-icon="error">error</span>
                        </div>
                        <div class="flex-1 min-w-0">
                            <h4 class="text-sm font-medium text-on-surface truncate">Corrupted_Data_Log.txt</h4>
                            <div class="flex items-center gap-2 mt-1">
                                <span class="text-xs text-error uppercase tracking-wider">Failed to Parse</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </aside>
</div>
