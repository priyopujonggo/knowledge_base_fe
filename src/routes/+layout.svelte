<script lang="ts">
	import "../app.css";
	import Navbar from "$lib/components/Navbar.svelte";
	import Footer from "$lib/components/Footer.svelte";
	import { theme } from "$lib/stores/theme";
	import { onMount } from "svelte";
	import { page } from "$app/stores";

	onMount(() => {
		document.documentElement.classList.remove("dark", "light");
		document.documentElement.classList.add($theme);
	});
</script>

<!-- Animated Background — global, ada di semua halaman -->
<div class="futuristic-bg" aria-hidden="true">
	<div class="nebula-layer"></div>
	<div class="particle-layer"></div>
	<div class="grid-layer"></div>
	<!-- Wave layer sebagai background global -->
	<div class="wave-bg">
		<svg
			class="w-[200%] h-full"
			viewBox="0 0 1200 120"
			preserveAspectRatio="none"
			xmlns="http://www.w3.org/2000/svg"
		>
			<defs>
				<linearGradient
					id="wave-grad-1"
					x1="0%"
					y1="0%"
					x2="100%"
					y2="0%"
				>
					<stop offset="0%" stop-color="transparent" />
					<stop
						offset="50%"
						stop-color="#4cd7f6"
						stop-opacity="0.15"
					/>
					<stop offset="100%" stop-color="transparent" />
				</linearGradient>
				<linearGradient
					id="wave-grad-2"
					x1="0%"
					y1="0%"
					x2="100%"
					y2="0%"
				>
					<stop offset="0%" stop-color="transparent" />
					<stop
						offset="50%"
						stop-color="#c3c0ff"
						stop-opacity="0.1"
					/>
					<stop offset="100%" stop-color="transparent" />
				</linearGradient>
			</defs>
			<path
				class="wave-layer"
				d="M0,60 C150,110 300,10 450,60 C600,110 750,10 900,60 C1050,110 1200,10 1350,60 L1350,120 L0,120 Z"
				fill="url(#wave-grad-1)"
			/>
			<path
				class="wave-layer-slow"
				d="M0,50 C150,100 300,0 450,50 C600,100 750,0 900,50 C1050,100 1200,0 1350,50 L1350,120 L0,120 Z"
				fill="url(#wave-grad-2)"
				opacity="0.5"
			/>
			<path
				class="wave-layer-fast"
				d="M0,70 C150,120 300,20 450,70 C600,120 750,20 900,70 C1050,120 1200,20 1350,70 L1350,120 L0,120 Z"
				fill="url(#wave-grad-1)"
				opacity="0.3"
			/>
		</svg>
	</div>
</div>

{#if !$page.url.pathname.startsWith('/dashboard') && !$page.url.pathname.startsWith('/login')}
	<Navbar />
{/if}

<main class="flex-grow flex flex-col relative z-10">
	<slot />
</main>

{#if !$page.url.pathname.startsWith('/dashboard') && !$page.url.pathname.startsWith('/login')}
	<Footer />
{/if}
