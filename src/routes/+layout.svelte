<script>
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
    import Navbar from '$lib/components/Navbar.svelte';
    import Topbar from '$lib/components/Topbar.svelte';
	
	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<style>
	@import url('https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap');
	* {
		font-family: "Inter", sans-serif;
	}
</style>

<div class="w-full h-full">
	<Navbar />
	<Topbar />
	<div class="w-5/6 h-15/16 absolute top-1/16 right-0 bg-white text-black">
		{@render children()}
	</div>
</div>
