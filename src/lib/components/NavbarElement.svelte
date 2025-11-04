<script>
    let { image, href, children } = $props();
</script>

<a {href} class="rounded-md bg-[#1f1f1f] hover:bg-gray-700 flex justify-center items-center min-h-12 w-5/6 h-fit cursor-pointer border-gray-400 transition-all">
    <p class="text-white font-bold h-fit w-fit wrap-anywhere">{@render children()}</p>
</a>