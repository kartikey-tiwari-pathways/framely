<script>
  export let post
</script>

<div class="card">
  <div class="header">
    <div class="pfp"></div>
    <div class="info">
      <p class="name">{post.user}</p>
      <p class="meta">{post.community} • {post.time}</p>
    </div>
  </div>

  <div class="image">
    <div class="placeholder">{post.artType}</div>
  </div>

  <div class="body">
    <h3>{post.title}</h3>
    <p>{post.caption}</p>

    <div class="tags">
      {#each post.tags as tag}
        <span>#{tag}</span>
      {/each}
    </div>
  </div>

  <div class="footer">
    <div class="stats">
      <span>❤️ {post.likes}</span>
      <span>💬 {post.comments}</span>
      <span>⭐ {post.saves}</span>
    </div>
    <button class="view">View</button>
  </div>
</div>

<style>
  .card {
    border-radius: 18px;
    border: 1px solid rgba(255,255,255,0.08);
    background: rgba(255,255,255,0.03);
    padding: 1rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    transition: 0.2s;
  }

  .card:hover {
    border-color: rgba(255,255,255,0.2);
    transform: translateY(-2px);
  }

  .header {
    display: flex;
    gap: 0.8rem;
    align-items: center;
  }

  .pfp {
    width: 42px;
    height: 42px;
    border-radius: 50%;
    background: linear-gradient(135deg, #ffb84a, #ff5ac8);
  }

  .name {
    margin: 0;
    font-weight: 600;
  }

  .meta {
    margin: 0;
    font-size: 0.8rem;
    opacity: 0.6;
  }

  .image {
    border-radius: 14px;
    background: rgba(255,255,255,0.05);
    height: 210px;
    display: flex;
    justify-content: center;
    align-items: center;
    overflow: hidden;
  }

  .placeholder {
    opacity: 0.7;
    font-weight: 600;
    letter-spacing: 1px;
  }

  h3 {
    margin: 0;
    font-size: 1.05rem;
  }

  p {
    margin: 0.4rem 0 0 0;
    font-size: 0.9rem;
    opacity: 0.75;
    line-height: 1.4;
  }

  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-top: 0.7rem;
  }

  .tags span {
    font-size: 0.75rem;
    padding: 0.25rem 0.6rem;
    border-radius: 999px;
    background: rgba(255,255,255,0.06);
    opacity: 0.85;
  }

  .footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .stats {
    display: flex;
    gap: 0.8rem;
    font-size: 0.85rem;
    opacity: 0.8;
  }

  .view {
    border: none;
    background: linear-gradient(135deg, #7b5cff, #ff5ac8);
    color: white;
    font-weight: 600;
    padding: 0.5rem 0.9rem;
    border-radius: 12px;
    cursor: pointer;
  }

  .view:hover {
    opacity: 0.9;
  }
</style>
