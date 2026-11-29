import { useEffect, useMemo, useState } from "react";

type Tab = "Home" | "Videos" | "Moments" | "Communities" | "Inbox" | "Profile";
type Post = {
  id: number;
  author: string;
  initials: string;
  topic: string;
  body: string;
  likes: number;
  replies: number;
  liked: boolean;
};

const initialPosts: Post[] = [
  { id: 1, author: "Aisha K.", initials: "AK", topic: "Creative corner", body: "You do not have to be brilliant at something to enjoy doing it. I made a very messy sketch today and had the best time.", likes: 28, replies: 6, liked: false },
  { id: 2, author: "Noah W.", initials: "NW", topic: "Music people", body: "Building a playlist for a long bus journey. What song makes an ordinary day feel like a movie?", likes: 19, replies: 11, liked: false },
  { id: 3, author: "Maya R.", initials: "MR", topic: "Study lounge", body: "Explaining a difficult topic to a friend helped it finally click. Learning together works.", likes: 42, replies: 9, liked: false }
];

const circles = [
  { name: "Creative corner", category: "Art, design & making", members: "2.4k", icon: "✦", tone: "violet", description: "Share projects in progress, experiments and ideas." },
  { name: "Music people", category: "Music & sound", members: "1.8k", icon: "♫", tone: "mint", description: "Discover new sounds and swap recommendations." },
  { name: "Study lounge", category: "Learning together", members: "3.1k", icon: "⌁", tone: "peach", description: "Make revision feel less like a solo mission." },
  { name: "Game makers", category: "Games & technology", members: "980", icon: "⌘", tone: "blue", description: "Talk game ideas, prototypes and creative coding." }
];

const nav: Tab[] = ["Home", "Videos", "Moments", "Communities", "Inbox", "Profile"];

function Icon({ name }: { name: Tab }) {
  const glyph: Record<Tab, string> = { Home: "⌂", Videos: "▶", Moments: "✧", Communities: "◈", Inbox: "▤", Profile: "○" };
  return <span className="nav-glyph" aria-hidden="true">{glyph[name]}</span>;
}

function Avatar({ initials, tone = "violet" }: { initials: string; tone?: string }) {
  return <span className={"avatar " + tone}>{initials}</span>;
}

export default function App() {
  const [tab, setTab] = useState<Tab>("Home");
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [search, setSearch] = useState("");
  const [draft, setDraft] = useState("");
  const [composer, setComposer] = useState(false);
  const [joined, setJoined] = useState<string[]>(["Creative corner", "Study lounge"]);
  const [moment, setMoment] = useState("");
  const [momentAdded, setMomentAdded] = useState(false);
  const [saved, setSaved] = useState<number[]>([]);
  const [quiet, setQuiet] = useState(true);
  const [videoLiked, setVideoLiked] = useState(false);
  const [videoComment, setVideoComment] = useState("");
  const [videoComments, setVideoComments] = useState<string[]>(["A nice little pause in the day."]);
  const [localVideoUrl, setLocalVideoUrl] = useState<string | null>(null);
  const [localVideoName, setLocalVideoName] = useState("");
  const [videoNotice, setVideoNotice] = useState("");

  useEffect(() => {
    return () => {
      if (localVideoUrl) URL.revokeObjectURL(localVideoUrl);
    };
  }, [localVideoUrl]);

  function addVideoComment() {
    const comment = videoComment.trim();
    if (!comment) return;
    setVideoComments((current) => [comment, ...current]);
    setVideoComment("");
    setVideoNotice("Your demo comment is visible only in this browser session.");
  }

  const visiblePosts = useMemo(
    () => posts.filter((p) => (p.body + p.author + p.topic).toLowerCase().includes(search.toLowerCase())),
    [posts, search]
  );

  function publish() {
    const body = draft.trim();
    if (!body) return;
    setPosts((current) => [{ id: Date.now(), author: "You", initials: "Y", topic: "Your circle", body, likes: 0, replies: 0, liked: false }, ...current]);
    setDraft("");
    setComposer(false);
    setTab("Home");
  }

  function toggleLike(id: number) {
    setPosts((current) => current.map((p) => p.id === id ? { ...p, liked: !p.liked, likes: p.likes + (p.liked ? -1 : 1) } : p));
  }

  function toggleJoin(name: string) {
    setJoined((current) => current.includes(name) ? current.filter((n) => n !== name) : [...current, name]);
  }

  function toggleSave(id: number) {
    setSaved((current) => current.includes(id) ? current.filter((n) => n !== id) : [...current, id]);
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="brand" onClick={() => setTab("Home")} aria-label="Kinloop home">
          <span className="brand-symbol"><i /><i /><i /></span><span>kinloop</span><small>EARLY PREVIEW</small>
        </button>
        <label className="top-search"><span>⌕</span><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search interests and posts" aria-label="Search interests and posts" /></label>
        <button className="profile-chip" onClick={() => setTab("Profile")}><Avatar initials="Y" tone="blue" /></button>
      </header>

      <div className="workspace">
        <aside className="sidebar">
          <p className="side-label">YOUR SPACE</p>
          <nav>{nav.map((item) => <button key={item} className={"nav-item " + (tab === item ? "selected" : "")} onClick={() => setTab(item)}><Icon name={item} />{item}</button>)}</nav>
          <div className="side-rule" />
          <p className="side-label">YOUR CIRCLES</p>
          {joined.map((name) => <button className="circle-shortcut" key={name} onClick={() => setTab("Communities")}><span />{name}</button>)}
          <button className="circle-shortcut muted" onClick={() => setTab("Communities")}>＋ Explore circles</button>
          <div className="sidebar-bottom"><strong>Connection, with care.</strong><p>Privacy and wellbeing come first.</p><button onClick={() => setTab("Profile")}>Safety settings ↗</button></div>
          <p className="side-footer">A calmer corner of the internet.</p>
        </aside>

        <main className="main">
          <div className="preview-note"><span /> SAMPLE PREVIEW · No real accounts or messages are collected.</div>

          {tab === "Home" && <>
            <section className="welcome">
              <div><p className="eyebrow">A SPACE TO BE YOURSELF</p><h1>Find your people.<br /><em>Keep your own pace.</em></h1><p className="intro">A space for shared interests, small wins and the things that make you, you.</p></div>
              <div className="hero-art" aria-hidden="true"><span className="orbit" /><b>k</b><i>✦</i></div>
            </section>
            <div className="feed-layout">
              <section>
                <div className="section-title"><div><p className="eyebrow">YOUR LITTLE CORNER</p><h2>Community feed</h2></div><button className="link-button" onClick={() => setComposer(!composer)}>{composer ? "Close" : "＋ Create post"}</button></div>
                {composer && <div className="panel composer"><div className="composer-heading"><Avatar initials="Y" tone="blue" /><div><strong>Share something with your circle</strong><small>Keep it kind. Keep personal details private.</small></div></div><textarea value={draft} maxLength={500} onChange={(e) => setDraft(e.target.value)} placeholder="A small win, an idea, a question..." /><div className="composer-actions"><small>{draft.length}/500</small><button className="primary" disabled={!draft.trim()} onClick={publish}>Share post ↗</button></div></div>}
                <div className="feed-filter"><strong>For your interests</strong><span>Following</span><small>{visiblePosts.length} posts</small></div>
                {visiblePosts.length === 0 ? <div className="panel empty"><h3>No matches yet</h3><p>Try another search or explore a circle.</p></div> : visiblePosts.map((post) => <article className="panel post" key={post.id}>
                  <div className="post-head"><Avatar initials={post.initials} tone={post.initials === "Y" ? "blue" : "violet"} /><div><strong>{post.author}</strong><small>{post.topic} · Community member</small></div><button className="more" onClick={() => toggleSave(post.id)} aria-label={saved.includes(post.id) ? "Unsave post" : "Save post"}>{saved.includes(post.id) ? "★" : "···"}</button></div>
                  <p className="post-copy">{post.body}</p>
                  <div className="post-actions"><button className={post.liked ? "liked" : ""} onClick={() => toggleLike(post.id)}>{post.liked ? "♥" : "♡"} {post.likes}</button><button onClick={() => setTab("Inbox")}>◯ {post.replies} replies</button><button className="save-action" onClick={() => toggleSave(post.id)}>{saved.includes(post.id) ? "Saved" : "Save"}</button></div>
                </article>)}
              </section>
              <aside className="right-rail">
                <div className="panel moment-panel"><p className="eyebrow">✧ THIS WEEK'S SHARED MOMENT</p><h3>What’s one tiny thing that made your week better?</h3><p>Little moments count. Add a line to our community collection.</p>{momentAdded ? <div className="success">✓ Your demo moment has been added.</div> : <><textarea value={moment} maxLength={180} onChange={(e) => setMoment(e.target.value)} placeholder="A tiny thing that made me smile..." /><button className="primary full" disabled={!moment.trim()} onClick={() => setMomentAdded(true)}>Add your moment ↗</button></>}<small className="moment-foot">128 sample moments · 2 days left</small></div>
                <div className="panel circles-panel"><div className="mini-title"><h3>Your circles</h3><button onClick={() => setTab("Communities")}>See all</button></div>{circles.filter((c) => joined.includes(c.name)).map((c) => <div className="mini-circle" key={c.name}><span className={"mini-icon " + c.tone}>{c.icon}</span><div><strong>{c.name}</strong><small>{c.category}</small></div></div>)}</div>
                <div className="kindness"><small>A SMALL REMINDER</small><p>You belong here without having to prove anything.</p></div>
              </aside>
            </div>
          </>}

          {tab === "Videos" && <section className="page video-page">
            <p className="eyebrow">WATCH, MAKE & SHARE</p>
            <h1>Short videos <em>preview.</em></h1>
            <p className="intro">A calmer place for creative clips, tiny tutorials and moments worth sharing.</p>
            <div className="video-safety-banner"><strong>Preview mode</strong><span>Only the sample clip and a video you choose on this device are shown. Nothing is uploaded or published.</span></div>
            <div className="video-layout">
              <article className="panel video-feature">
                <div className="video-player-wrap">
                  <video key={localVideoUrl || "sample"} className="video-player" controls playsInline preload="metadata" aria-label="Short video preview">
                    <source src={localVideoUrl || "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"} type="video/mp4" />
                    Your browser does not support video playback.
                  </video>
                </div>
                <div className="video-details">
                  <span className="video-tag">{localVideoUrl ? "LOCAL DEVICE PREVIEW" : "SAMPLE CLIP · CC0"}</span>
                  <h2>{localVideoName || "A little nature break"}</h2>
                  <p>{localVideoUrl ? "This file is being previewed locally. It has not been sent to Kinloop." : "A short demonstration clip showing how a video post can look in Kinloop. Sample video from MDN's CC0 media collection."}</p>
                  <div className="video-actions">
                    <button className={videoLiked ? "liked" : ""} onClick={() => setVideoLiked(!videoLiked)}>{videoLiked ? "♥ Liked" : "♡ Like"} · {videoLiked ? 1 : 0}</button>
                    <button onClick={() => document.getElementById("video-comment-input")?.focus()}>◯ Comment · {videoComments.length}</button>
                    <button onClick={() => setVideoNotice("The reporting flow is a preview only. Reports will need a secure backend and human review before launch.")}>⚑ Safety</button>
                  </div>
                </div>
              </article>
              <aside className="video-side">
                <div className="panel video-upload-panel">
                  <span className="video-side-icon">＋</span>
                  <p className="eyebrow">TRY A CLIP</p>
                  <h3>Preview a video from your device</h3>
                  <p>Choose a video to test the player on your phone or computer. It stays in this browser and is not sent to a server.</p>
                  <label className="video-file-label">Choose a video
                    <input className="video-file-input" type="file" accept="video/*" aria-label="Choose a video stored on this device" onChange={(event) => {
                      const file = event.currentTarget.files?.[0];
                      if (!file) return;
                      if (!file.type.startsWith("video/")) {
                        setVideoNotice("Choose a video file to preview.");
                      } else if (file.size > 80 * 1024 * 1024) {
                        setVideoNotice("For this local preview, choose a video smaller than 80 MB.");
                      } else {
                        setLocalVideoUrl(URL.createObjectURL(file));
                        setLocalVideoName(file.name);
                        setVideoNotice("Local preview ready. Your video has not been uploaded or published.");
                      }
                      event.currentTarget.value = "";
                    }} />
                  </label>
                  {localVideoUrl && <button className="video-reset" onClick={() => { setLocalVideoUrl(null); setLocalVideoName(""); setVideoNotice("Showing the sample clip again."); }}>Back to sample clip</button>}
                  <small>Local preview only · No account · No public post</small>
                </div>
                <div className="panel video-prompt-panel">
                  <p className="eyebrow">VIDEO IDEAS</p>
                  <h3>Make something worth sharing.</h3>
                  <div className="video-prompt"><span>01</span><p>Show how you made something</p></div>
                  <div className="video-prompt"><span>02</span><p>Teach one small thing you know</p></div>
                  <div className="video-prompt"><span>03</span><p>Share a creative process</p></div>
                  <small>Public uploads will stay disabled until Kinloop's safety systems are ready.</small>
                </div>
              </aside>
            </div>
            <section className="panel video-comments-panel">
              <div className="video-comments-heading"><div><h3>Conversation</h3><small>Demo comments are stored only in this page session.</small></div><span>{videoComments.length} comments</span></div>
              <div className="video-comment-compose">
                <input id="video-comment-input" value={videoComment} maxLength={180} onChange={(event) => setVideoComment(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") addVideoComment(); }} placeholder="Write a kind comment..." aria-label="Write a demo comment" />
                <button className="primary" disabled={!videoComment.trim()} onClick={addVideoComment}>Add comment</button>
              </div>
              <div className="video-comment-list">{videoComments.map((comment, index) => <div className="video-comment" key={index}><Avatar initials={index === 0 && comment === "A nice little pause in the day." ? "AK" : "Y"} tone="violet" /><p>{comment}<small>{index === 0 && comment === "A nice little pause in the day." ? "Sample community comment" : "Your demo comment"}</small></p></div>)}</div>
              {videoNotice && <p className="video-notice" role="status">{videoNotice}</p>}
            </section>
          </section>}

          {tab === "Moments" && <section className="page"><p className="eyebrow">MAKE SOMETHING TOGETHER</p><h1>Shared <em>Moments.</em></h1><p className="intro">Little contributions, gathered into something bigger. No rankings. No pressure.</p><div className="panel feature"><div className="moment-number"><b>128</b><small>little moments<br />and counting</small></div><div><p className="eyebrow">OPEN THIS WEEK</p><h2>What’s one tiny thing that made your week better?</h2><p>Share a song, a kind message, a new idea or a quiet afternoon.</p>{momentAdded ? <div className="success">✓ Your demo moment is in the collection.</div> : <><textarea value={moment} maxLength={180} onChange={(e) => setMoment(e.target.value)} placeholder="My tiny moment was..." /><button className="primary" disabled={!moment.trim()} onClick={() => setMomentAdded(true)}>Contribute a moment ↗</button></>}</div></div><div className="section-title lower"><div><p className="eyebrow">COMMUNITY COLLECTION</p><h2>Moments from the week</h2></div><small className="sample-pill">Sample content</small></div><div className="quote-grid"><div className="panel quote"><b>“</b><p>My little brother showed me a drawing he had been working on for days.</p><small>Shared by a community member</small></div><div className="panel quote mint-bg"><b>“</b><p>Finally understood a tricky question after explaining it to a friend.</p><small>Shared by a community member</small></div><div className="panel quote peach-bg"><b>“</b><p>Walked home with my favourite playlist and no rush.</p><small>Shared by a community member</small></div></div></section>}

          {tab === "Communities" && <section className="page"><p className="eyebrow">FIND YOUR PEOPLE</p><h1>Interest-based <em>circles.</em></h1><p className="intro">Small communities built around what you love learning, making and exploring.</p><div className="community-toolbar"><label className="top-search"><span>⌕</span><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Find a circle by interest" /></label><small className="sample-pill">{joined.length} joined in this demo</small></div><div className="community-grid">{circles.filter((c) => (c.name + c.category + c.description).toLowerCase().includes(search.toLowerCase())).map((c) => <article className="panel community-card" key={c.name}><span className={"community-icon " + c.tone}>{c.icon}</span><small className="eyebrow">{c.category}</small><h3>{c.name}</h3><p>{c.description}</p><div className="community-actions"><small>◉ {c.members} members</small><button className={joined.includes(c.name) ? "joined" : "join"} onClick={() => toggleJoin(c.name)}>{joined.includes(c.name) ? "✓ Joined" : "＋ Join circle"}</button></div></article>)}</div></section>}

          {tab === "Inbox" && <section className="page"><p className="eyebrow">YOUR PEOPLE, YOUR PACE</p><h1>Inbox <em>preview.</em></h1><p className="intro">In the full product, conversations will be limited to approved connections and carefully moderated spaces.</p><div className="panel inbox-empty"><span>✉</span><h2>Messages are not switched on yet.</h2><p>This preview does not send or collect messages. Age-aware access rules, reporting, blocking and trained human moderation must be ready before real messaging launches.</p><button className="secondary" onClick={() => setTab("Profile")}>Review safety principles</button></div></section>}

          {tab === "Profile" && <section className="page"><p className="eyebrow">YOUR SPACE, YOUR CHOICES</p><h1>Make it <em>yours.</em></h1><p className="intro">A profile should help people find shared interests, not reveal private details.</p><div className="profile-layout"><div className="panel profile-card"><Avatar initials="Y" tone="blue" /><h2>Your demo profile</h2><p>Curious mind · Creative energy</p><small className="sample-pill">Private by default · Preview only</small><div className="profile-stats"><div><b>{posts.length}</b><small>demo posts</small></div><div><b>{joined.length}</b><small>circles joined</small></div><div><b>{saved.length}</b><small>saved</small></div></div></div><div className="panel settings"><h2>Privacy & wellbeing</h2><div className="setting"><div><strong>Quiet mode</strong><small>Keep notifications calm by default.</small></div><button className={"toggle " + (quiet ? "on" : "")} onClick={() => setQuiet(!quiet)} aria-label="Toggle quiet mode"><span /></button></div><div className="setting"><div><strong>Private profile</strong><small>Only approved connections should see private details.</small></div><b>ON BY DEFAULT</b></div><div className="setting"><div><strong>Stranger messages</strong><small>Unknown accounts cannot start a private conversation.</small></div><b>RESTRICTED</b></div><div className="safety-box"><strong>Safety is a product feature.</strong><p>Blocking, reporting, appeals and human review need a real backend and trained safeguarding team before launch.</p></div></div></div><div className="premium"><div><small>LATER, NOT NOW</small><h2>Kinloop Plus</h2><p>Optional themes and profile customisation. Never pay for reach, likes or visibility.</p></div><b>✦</b><span>Coming later</span></div></section>}

          <footer className="main-footer">Made for connection, not comparison. <span>✦</span></footer>
        </main>
      </div>
      <nav className="mobile-nav" aria-label="Mobile navigation">{nav.map((item) => <button key={item} className={tab === item ? "active" : ""} onClick={() => setTab(item)}><Icon name={item} /><small>{item}</small></button>)}</nav>
    </div>
  );
}
