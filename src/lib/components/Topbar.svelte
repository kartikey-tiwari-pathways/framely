<script>
    import { auth, db, userData } from "$lib";
    import { doc, getDoc } from "firebase/firestore";
    import { onMount } from "svelte";

    let loggedIn = !!auth.currentUser;

    let avatar = $state();
    let username = $state();


    onMount(async () => {
        if (!loggedIn) {
            return;
        }
        avatar = userData.avatarUrl
        username = userData.username;
    });
</script>

<div class="w-full h-1/16 bg-[#1f1f1f] absolute top-0 left-0 flex border-gray-400 border-b-2 justify-end items-center gap-2">
    {#if !loggedIn}
        <button class="rounded-md cursor-pointer h-2/3 w-fit p-2 bg-red-500 hover:bg-red-700 flex items-center justify-center font-bold text-white transition-all" type="button">Login</button>
        <button class="rounded-md cursor-pointer h-2/3 w-fit p-2 bg-blue-500 hover:bg-blue-700 flex items-center justify-center font-bold text-white transition-all mr-2" type="button">Signup</button>
    {:else}
        <p>{username}</p>
        <img src={avatar} alt="Avatar" class="rounded-full" />
    {/if}
</div>