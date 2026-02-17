<script>
  import PostCard from "$lib/components/PostCard.svelte"
  import CommunityCard from "$lib/components/CommunityCard.svelte"

  const posts = [
    {
      user: "lumi_draws",
      community: "Digital Illustration",
      time: "2h ago",
      artType: "DIGITAL ART",
      title: "Moonlit Character Concept",
      caption: "Experimenting with lighting + soft shading. Trying to build my portfolio.",
      tags: ["characterdesign", "conceptart", "lighting"],
      likes: 1284,
      comments: 76,
      saves: 202
    },
    {
      user: "ink.ghost",
      community: "Manga Paneling",
      time: "6h ago",
      artType: "MANGA PANEL",
      title: "Panel Flow Practice",
      caption: "Trying to make my storytelling less stiff. Feedback appreciated.",
      tags: ["manga", "panels", "storytelling"],
      likes: 912,
      comments: 54,
      saves: 111
    }
  ]

  const communities = [
    { name: "Digital Illustration", desc: "Paint, render, and share digital art." },
    { name: "Manga Paneling", desc: "Learn panel composition & storytelling." },
    { name: "Beginner Artists", desc: "A safe place for learning & feedback." }
  ]
</script>

<section class="hero">
  <h1>Welcome back.</h1>

  <div class="stats">
    <div class="stat">
      <h2>12</h2>
      <p>Communities Joined</p>
    </div>
    <div class="stat">
      <h2>4</h2>
      <p>Posts This Week</p>
    </div>
    <div class="stat">
      <h2>87</h2>
      <p>New Followers</p>
    </div>
  </div>
</section>

<section class="grid">
  <div class="left">
    <h2>Your Feed</h2>
    <div class="posts">
      {#each posts as post}
        <PostCard {post} />
      {/each}
    </div>
  </div>

  <div class="right">
    <h2>Suggested Communities</h2>
    <div class="communities">
      {#each communities as community}
        <CommunityCard {community} />
      {/each}
    </div>

    <div class="tip">
      <h3>Tip of the Day</h3>
      <p>
        Just have fun! No need to be so perfect all the time. Post your trash as well as your gold!
      </p>
    </div>
  </div>
</section>

<style>
  .hero {
    margin-bottom: 2rem;
    padding: 2rem;
    border-radius: 22px;
    background: linear-gradient(135deg, rgba(123,92,255,0.25), rgba(255,90,200,0.18));
    border: 1px solid rgba(255,255,255,0.08);
  }

  h1 {
    font-size: 2.2rem;
    margin: 0;
  }

  .hero p {
    margin-top: 0.6rem;
    opacity: 0.75;
    max-width: 700px;
  }

  .stats {
    margin-top: 1.6rem;
    display: flex;
    gap: 1rem;
  }

  .stat {
    flex: 1;
    padding: 1rem;
    border-radius: 16px;
    background: rgba(255,255,255,0.05);
  }

  .stat h2 {
    margin: 0;
    font-size: 1.6rem;
  }

  .stat p {
    margin: 0.2rem 0 0 0;
    opacity: 0.65;
    font-size: 0.85rem;
  }

  .grid {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 2rem;
  }

  .posts {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    margin-top: 1rem;
  }

  .communities {
    display: flex;
    flex-direction: column;
    gap: 0.8rem;
    margin-top: 1rem;
  }

  .tip {
    margin-top: 1.5rem;
    padding: 1.2rem;
    border-radius: 18px;
    border: 1px solid rgba(255,255,255,0.08);
    background: rgba(255,255,255,0.03);
  }

  .tip h3 {
    margin: 0;
    font-size: 1rem;
  }

  .tip p {
    margin-top: 0.6rem;
    font-size: 0.85rem;
    opacity: 0.75;
    line-height: 1.4;
  }
</style>
