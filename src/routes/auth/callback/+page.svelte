<script lang="ts">
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';

  onMount(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get('token');

    if (token) {
      // Simpan token ke localStorage
      localStorage.setItem('access_token', token);
      // Redirect ke dashboard
      goto('/dashboard');
    } else {
      // Kalau tidak ada token, redirect ke login
      goto('/login');
    }
  });
</script>

<div class="flex items-center justify-center min-h-screen">
  <p>Redirecting...</p>
</div>