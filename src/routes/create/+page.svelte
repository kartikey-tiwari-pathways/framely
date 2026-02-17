<section class="create">
  <h1>Create Post</h1>
  <p>Upload your work. Add context. Make it easier for people to actually understand your process.</p>

  <div class="grid">
    <div class="upload">
      <div class="box">
        <p class="big">Drop your artwork here</p>
        <p class="small">PNG / JPG / GIF • max 20MB</p>
        <button>Upload File</button>
      </div>

      <div class="preview">
        <p class="label">Preview</p>
        <div class="preview-box">ART PREVIEW</div>
      </div>
    </div>

    <div class="form">
      <label>
        Title
        <input placeholder="e.g. Character concept sketch (Day 7)" />
      </label>

      <label>
        Caption / Description
        <textarea placeholder="Explain your process, tools, struggles, or what feedback you want."></textarea>
      </label>

      <label>
        Community
        <select>
          <option>Digital Illustration</option>
          <option>Beginner Artists</option>
          <option>Manga Paneling</option>
          <option>Pixel Art</option>
          <option>Figure Drawing</option>
        </select>
      </label>

      <label>
        Tags
        <input placeholder="e.g. anatomy, shading, lineart, manga" />
      </label>

      <div class="toggles">
        <div class="toggle">
          <input type="checkbox" checked />
          <span>Allow Critique</span>
        </div>

        <div class="toggle">
          <input type="checkbox" />
          <span>Hide Like Count</span>
        </div>
      </div>

      <button class="post">Post to Framely</button>
    </div>
  </div>
</section>

<style>
  .create h1 {
    margin: 0;
    font-size: 2rem;
  }

  .create p {
    margin-top: 0.4rem;
    opacity: 0.7;
    max-width: 750px;
  }

  .grid {
    margin-top: 2rem;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
  }

  .upload, .form {
    border-radius: 22px;
    border: 1px solid rgba(255,255,255,0.08);
    background: rgba(255,255,255,0.03);
    padding: 1.5rem;
  }

  .box {
    border-radius: 18px;
    padding: 2rem;
    border: 1px dashed rgba(255,255,255,0.2);
    text-align: center;
  }

  .big {
    font-size: 1.2rem;
    font-weight: 700;
    margin: 0;
  }

  .small {
    margin-top: 0.4rem;
    font-size: 0.85rem;
    opacity: 0.6;
  }

  .box button {
    margin-top: 1rem;
    border: none;
    background: linear-gradient(135deg, #7b5cff, #ff5ac8);
    color: white;
    padding: 0.7rem 1.2rem;
    border-radius: 14px;
    font-weight: 700;
    cursor: pointer;
  }

  .preview {
    margin-top: 1.5rem;
  }

  .label {
    margin: 0 0 0.6rem 0;
    opacity: 0.7;
    font-weight: 600;
  }

  .preview-box {
    height: 220px;
    border-radius: 16px;
    background: rgba(255,255,255,0.05);
    display: flex;
    justify-content: center;
    align-items: center;
    opacity: 0.65;
    font-weight: 700;
    letter-spacing: 1px;
  }

  label {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    margin-bottom: 1.2rem;
    font-weight: 600;
    font-size: 0.9rem;
  }

  input, textarea, select {
    padding: 0.8rem 1rem;
    border-radius: 14px;
    border: 1px solid rgba(255,255,255,0.1);
    background: rgba(255,255,255,0.03);
    color: white;
    outline: none;
    font-size: 0.9rem;
  }

  textarea {
    min-height: 120px;
    resize: none;
    line-height: 1.4;
  }

  .toggles {
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
    margin: 1.2rem 0;
  }

  .toggle {
    display: flex;
    gap: 0.7rem;
    align-items: center;
    font-weight: 500;
    opacity: 0.85;
  }

  .post {
    width: 100%;
    padding: 0.9rem;
    border-radius: 16px;
    border: none;
    background: linear-gradient(135deg, #4affd6, #7b5cff);
    font-weight: 800;
    cursor: pointer;
    font-size: 1rem;
    color: black;
  }

  .note {
    margin-top: 1rem;
    font-size: 0.8rem;
    opacity: 0.6;
    text-align: center;
  }
</style>
