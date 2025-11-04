<script>
    import { page } from "$app/state";
</script>

<div class="w-screen h-screen flex items-center justify-center flex-col border-2">
    <p class="text-4xl font-bold">There was an error!</p>
    <p class="text-base">{page.status}: {page.error.message}</p>
</div>