export default function About() {
  return (
    <section id="about" className="quiet-section profile-spread" aria-labelledby="profile-title">
      <img className="profile-arch" src="/arch-1536.jpg" srcSet="/arch-768.jpg 768w, /arch-1536.jpg 1536w" sizes="(max-width: 760px) 90vw, 52vw" alt="" loading="lazy" />
      <div>
        <h2 id="profile-title">About me</h2>
        <p className="profile-opening">I started with <em>C and C++.</em></p>
        <p>I still like tracing what happens between a click and the screen changing. For Pulse, that meant following a playback event from Windows into React. For Hunter, it meant checking how a page responded before the next action.</p>
        <div className="profile-byline">
          <img src="/avtar-320.webp" width="52" height="52" loading="lazy" alt="Portrait of Tushal Anand" />
          <div><strong>Tushal Anand</strong><small>Chandigarh University · Mohali, India</small></div>
        </div>
      </div>
    </section>
  );
}
