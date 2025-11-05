<script>
    import unfilled_upvote from "$lib/assets/unfilled_upvote.png";
    import unfilled_downvote from "$lib/assets/unfilled_downvote.png";
    import comments_icon from "$lib/assets/comments_icon.png";

    import { DocumentReference, DocumentSnapshot } from "firebase/firestore";

    import { onDestroy, onMount } from "svelte";

    import { doc, getDoc } from "firebase/firestore";
    import { db } from "$lib";
    
    let { post_id } = $props();

    /**
     * @type {DocumentReference}
     */
    let post_reference;
    /**
     * @type {DocumentSnapshot}
     */
    let post_snapshot;
    let post = $state();

    let author = $state();
    let text = $state();
    let likes = $state();
    let dislikes = $state();
    let comments = $state();

    onMount(async () => {
        post_reference = doc(db, "posts", post_id);
        post_snapshot = await getDoc(post_reference);
        post = post_snapshot.data();
        
        const author_reference = doc(db, "users", post.author);
        const author_snapshot = await getDoc(author_reference);
        const author_data = author_snapshot.data();
        if (author_data) {
            author = author_data.username;
        } else {
            author = "[deleted]"
        }

        text = post.content;
        likes = post.likes;
        dislikes = post.dislikes;
        comments = post.commentCount;
    });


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

{#if post}
    <a href={`/posts/${post_id}`} class="transition-all rounded-md bg-gray-200 hover:bg-gray-300 p-2 w-1/2 h-fit cursor-pointer border-gray-400 border-t-2">
        <p class="text-sm text-gray-700">{author}</p>
        <p class="ml-2 text-base text-black">{text}</p>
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
{/if}