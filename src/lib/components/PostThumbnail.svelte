<script>
    import unfilled_upvote from "$lib/assets/unfilled_upvote.png";
    import unfilled_downvote from "$lib/assets/unfilled_downvote.png";
    import comments_icon from "$lib/assets/comments_icon.png";
    let { children, post_id } = $props();
    let likes = 34;
    let dislikes = 41;
    let comments = 2;
    function like() {
        // 
    }

    function dislike() {
        // 
    }

    function comment() {
        // 
    }
</script>

<a href={`/posts/${post_id}`} class="transition-all rounded-md bg-gray-200 hover:bg-gray-300 p-2 w-1/2 h-fit cursor-pointer border-gray-400 border-t-2">
    {@render children()}
    <br />
    <div class="flex rounded-md w-999/1000 h-8">
        <div class="flex justify-start">
            <!-- svelte-ignore event_directive_deprecated -->
            <button on:click|preventDefault={likeFunction} type="button" class="flex rounded-l-md border-2 items-center cursor-pointer p-1 hover:bg-gray-400 transition-all">
                <img class="w-5 h-5" src={unfilled_upvote} alt="Unfilled Upvote" />
                <p class="text-sm">{likes}</p>
            </button>
            <!-- svelte-ignore event_directive_deprecated -->
            <button on:click|preventDefault={dislikeFunction} type="button" class="rounded-r-md border-2 border-l-0 flex items-center cursor-pointer p-1 hover:bg-gray-400 transition-all">
                <img class="w-5 h-5" src={unfilled_downvote} alt="Unfilled Downvote" />
                <p class="text-sm">{dislikes}</p>
            </button>

        </div>
        <div class="flex ml-auto justify-end">
            <!-- svelte-ignore event_directive_deprecated -->
            <button type="button" on:click|preventDefault={commentFunction} class="border-2 rounded-md cursor-pointer flex items-center p-1 hover:bg-gray-400 transition-all">
                <img class="w-5 h-5" src={comments_icon} alt="Comments" />
                <p class="text-sm">{comments}</p>
            </button>
        </div>
    </div>
</a>