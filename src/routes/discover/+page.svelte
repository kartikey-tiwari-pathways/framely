<script>
  import PostCard from "$lib/components/PostCard.svelte"

  const trending = [
    {
      user: "atelier.vex",
      community: "Environment Art",
      time: "1h ago",
      artType: "ENVIRONMENT",
      title: "Cyberpunk Alley Study",
      caption: "Practicing atmospheric lighting. Inspired by Blade Runner vibes.",
      tags: ["cyberpunk", "lighting", "environment"],
      likes: 5042,
      comments: 321,
      saves: 811
    },
    {
      user: "pixel.bun",
      community: "Pixel Art",
      time: "3h ago",
      artType: "PIXEL ART",
      title: "Potion Shop Tileset",
      caption: "Made a cozy RPG tileset pack. Thinking of expanding it.",
      tags: ["pixelart", "gamedev", "tileset"],
      likes: 2890,
      comments: 210,
      saves: 602
    },
    {
      user: "anatomy_grind",
      community: "Figure Drawing",
      time: "5h ago",
      artType: "FIGURE STUDY",
      title: "Gesture Studies (Day 14)",
      caption: "Daily practice streak continues. Critique welcome.",
      tags: ["gesture", "anatomy", "practice"],
      likes: 1733,
      comments: 98,
      saves: 255
    }
  ]
</script>

<section class="top">
  <h1>Discover</h1>

  <div class="search">
    <input placeholder="Search communities, tags, artists..." />
    <button>Search</button>
  </div>
</section>

<section class="filters">
  <button class="active">Trending</button>
  <button>New</button>
  <button>Beginner Friendly</button>
  <button>Critique</button>
  <button>Challenges</button>
</section>

<section class="feed">
  {#each trending as post}
    <PostCard {post} />
  {/each}
</section>

<style>
  .top {
    margin-bottom: 1.5rem;
  }

  h1 {
    margin: 0;
    font-size: 2rem;
  }

  p {
    margin-top: 0.4rem;
    opacity: 0.7;
  }

  .search {
    margin-top: 1.2rem;
    display: flex;
    gap: 0.7rem;
  }

  input {
    flex: 1;
    padding: 0.8rem 1rem;
    border-radius: 14px;
    border: 1px solid rgba(255,255,255,0.1);
    background: rgba(255,255,255,0.03);
    color: white;
    outline: none;
  }

  button {
    border: none;
    background: linear-gradient(135deg, #7b5cff, #ff5ac8);
    color: white;
    font-weight: 600;
    padding: 0.8rem 1.2rem;
    border-radius: 14px;
    cursor: pointer;
  }

  .filters {
    display: flex;
    gap: 0.6rem;
    margin-bottom: 1.5rem;
    flex-wrap: wrap;
  }

  .filters button {
    background: rgba(255,255,255,0.05);
    border: 1px solid rgba(255,255,255,0.08);
    font-weight: 600;
    padding: 0.5rem 1rem;
    border-radius: 999px;
    cursor: pointer;
  }

  .filters button.active {
    background: rgba(255,255,255,0.12);
    border-color: rgba(255,255,255,0.2);
  }

  .feed {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 1rem;
  }
</style>
