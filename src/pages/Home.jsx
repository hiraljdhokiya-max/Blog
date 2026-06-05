import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const blogs = [
    {
      id: 1,
      title: "Master React in 2026",
      desc: "Learn modern React with projects and hooks.",
    },
    {
      id: 2,
      title: "Supabase Full Guide",
      desc: "Authentication, Database and CRUD operations.",
    },
    {
      id: 3,
      title: "Build Full Stack Apps",
      desc: "Create real-world projects using React + Supabase.",
    },
  ];

  return (
    <div className="home-page">
      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Discover Amazing Tech Blogs</h1>

          <p>
            Explore React, JavaScript, Supabase, Frontend Development and Full
            Stack Projects.
          </p>

          <div className="hero-buttons">
            <button onClick={() => navigate("/blogs")}>Explore Blogs</button>

            <button
              className="dashboard-btn"
              onClick={() => navigate("/dashboard")}
            >
              Dashboard
            </button>
          </div>
        </div>

        {/* HERO IMAGE */}
        <img
          src="https://images.unsplash.com/photo-1498050108023-c5249f4df085"
          alt="hero"
        />
      </section>

      {/* FEATURED BLOGS */}
      <section className="featured-section">
        <h2>Featured Blogs</h2>

        <div className="featured-container">
          {blogs.map((blog) => (
            <div className="featured-card" key={blog.id}>
              <img
                src={`https://picsum.photos/300/200?random=${blog.id}`}
                alt="blog"
              />

              <h3>{blog.title}</h3>

              <p>{blog.desc}</p>

              <button onClick={() => navigate("/blogs")}>Read More</button>
            </div>
          ))}
        </div>
      </section>

      {/* TRENDING TOPICS */}
      <section className="topics-section">
        <h2>Trending Topics</h2>

        <div className="topics">
          <span>React</span>
          <span>JavaScript</span>
          <span>Supabase</span>
          <span>CSS</span>
          <span>Frontend</span>
          <span>Backend</span>
          <span>Full Stack</span>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="cta-section">
        <h2>Start Writing Your Own Blogs Today 🚀</h2>

        <button onClick={() => navigate("/create")}>Create Blog</button>
      </section>
    </div>
  );
}
