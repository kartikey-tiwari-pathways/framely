<script>
  import Navbar from "$lib/components/Navbar.svelte"
  import Home from "./home/+page.svelte"
  import Discover from "./discover/+page.svelte"
  import Create from "./create/+page.svelte"

  let page = "home"

  const pages = {
    home: Home,
    discover: Discover,
    create: Create
  }
</script>

<main>
  <Navbar bind:page />

  <div class="content">
    <svelte:component this={pages[page]} />
  </div>
</main>

<style>
  main {
    font-family: system-ui, sans-serif;
    background: #0b0d12;
    min-height: 100vh;
    color: white;
  }

  .content {
    padding: 2rem;
    max-width: 1100px;
    margin: auto;
  }
</style>
