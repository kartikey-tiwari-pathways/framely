<script>
  export let page
</script>

<nav>
  <div class="logo">
    Framely
    <span>beta</span>
  </div>

  <div class="links">
    <button class:active={page==="home"} on:click={() => page="home"}>Home</button>
    <button class:active={page==="discover"} on:click={() => page="discover"}>Discover</button>
    <button class:active={page==="create"} on:click={() => page="create"}>Create</button>
  </div>

  <div class="profile">
    <div class="pfp"></div>
    <div class="name">
      <p class="username">john doe</p>
      <p class="tag">@artist-in-training</p>
    </div>
  </div>
</nav>

<style>
  nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1.2rem 2rem;
    border-bottom: 1px solid rgba(255,255,255,0.08);
    position: sticky;
    top: 0;
    background: rgba(11,13,18,0.9);
    backdrop-filter: blur(10px);
    z-index: 10;
  }

  .logo {
    font-weight: 700;
    font-size: 1.3rem;
    letter-spacing: 0.5px;
  }

  .logo span {
    font-size: 0.75rem;
    margin-left: 0.5rem;
    padding: 0.15rem 0.5rem;
    border-radius: 999px;
    background: rgba(255,255,255,0.1);
    color: rgba(255,255,255,0.7);
  }

  .links {
    display: flex;
    gap: 0.7rem;
  }

  button {
    background: transparent;
    border: 1px solid rgba(255,255,255,0.1);
    color: rgba(255,255,255,0.7);
    padding: 0.5rem 1rem;
    border-radius: 12px;
    cursor: pointer;
    transition: 0.2s;
    font-weight: 500;
  }

  button:hover {
    border-color: rgba(255,255,255,0.25);
    color: white;
  }

  button.active {
    background: rgba(255,255,255,0.1);
    color: white;
  }

  .profile {
    display: flex;
    gap: 0.75rem;
    align-items: center;
  }

  .pfp {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    background: linear-gradient(135deg, #ff5ac8, #7b5cff);
  }

  .username {
    margin: 0;
    font-weight: 600;
    font-size: 0.9rem;
  }

  .tag {
    margin: 0;
    font-size: 0.75rem;
    opacity: 0.6;
  }
</style>
