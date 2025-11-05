<script>
    import { goto } from "$app/navigation";
    import { auth } from "$lib";
    import { signInWithEmailAndPassword } from "firebase/auth";
    import { onMount } from "svelte";
    
    onMount(() => {
        if (auth.currentUser) {
            goto("/");
        }
    });
    function login() {
        signInWithEmailAndPassword(auth, )
    }
</script>

<form class="w-full h-full flex flex-col gap-2 justify-center items-center" on:submit={login}>
    <h1 class="text-4xl font-bold text-black">Login</h1>
    <input type="email" name="email" placeholder="Email ..." class="bg-white border-2 rounded-md p-1" />
    <input type="password" name="password" placeholder="Password..." class="bg-white border-2 rounded-md p-1" />
    <button type="submit" class="bg-red-500 rounded-md p-2 text-white font-bold hover:bg-red-600 transition-all cursor-pointer">Log in</button>
    <button type="button" class="bg-white border rounded-md p-1 text-black font-bold hover:bg-gray-300 transition-all cursor-pointer">Continue with Google</button>
    <a href="/auth/signup" class="text-sm text-blue-500 underline">Don't have an account yet? Create one today!</a>
</form>