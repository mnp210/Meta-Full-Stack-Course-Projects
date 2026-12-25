export default function LandingSection() {
  return (
    <section id="landing-section" className="landing-section" aria-labelledby="landing-greeting">
      <div className="landing-inner">
        <div className="avatar-badge" aria-hidden="true">AP</div>
        <p id="landing-greeting" className="greeting">
          Hello, I am Amina!
        </p>
        <h1 className="bio-headline">
          A full-stack developer specialising in React, Python, and Django APIs
        </h1>
      </div>
    </section>
  );
}
