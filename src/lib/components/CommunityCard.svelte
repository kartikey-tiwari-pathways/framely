<script>
  export let community
</script>

<div class="community">
  <div class="icon"></div>
  <div class="text">
    <h4>{community.name}</h4>
    <p>{community.desc}</p>
  </div>
  <button>Join</button>
</div>

<style>
  .community {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem;
    border-radius: 16px;
    border: 1px solid rgba(255,255,255,0.08);
    background: rgba(255,255,255,0.03);
    gap: 1rem;
  }

  .icon {
    width: 44px;
    height: 44px;
    border-radius: 14px;
    background: linear-gradient(135deg, #4affd6, #7b5cff);
  }

  h4 {
    margin: 0;
    font-size: 0.95rem;
  }

  p {
    margin: 0.25rem 0 0 0;
    font-size: 0.8rem;
    opacity: 0.65;
  }

  button {
    border: none;
    background: rgba(255,255,255,0.1);
    color: white;
    padding: 0.5rem 0.9rem;
    border-radius: 12px;
    cursor: pointer;
    font-weight: 600;
  }

  button:hover {
    background: rgba(255,255,255,0.15);
  }
</style>
