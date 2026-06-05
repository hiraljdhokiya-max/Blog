import { useEffect, useState } from "react";
import { supabase } from "../Services/Supabase";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [blogs, setBlogs] = useState([]);
  const navigate = useNavigate();

  async function fetchBlogs() {
    const { data } = await supabase.from("blogs").select("*");
    setBlogs(data);
  }

  useEffect(() => {
    fetchBlogs();
  }, []);

  // DELETE
  async function deleteBlog(id) {
    await supabase.from("blogs").delete().eq("id", id);
    fetchBlogs(); // refresh
  }

  return (
    <div className="dashboard-page">
      {/* TOP SECTION */}
      <div className="dashboard-top">
        <h1>Dashboard</h1>

        <button className="create-btn" onClick={() => navigate("/create")}>
          + Create Blog
        </button>
      </div>

      {/* BLOGS */}
      <div className="dashboard-blogs">
        {blogs.map((blog) => (
          <div className="dashboard-card" key={blog.id}>
            <img
              src={`https://picsum.photos/300/200?random=${blog.id}`}
              alt="blog"
            />

            <div className="dashboard-content">
              <h2>{blog.title}</h2>

              <p>{blog.body.slice(0, 100)}...</p>

              {/* ACTION BUTTONS */}
              <div className="dashboard-actions">
                <button
                  className="view-btn"
                  onClick={() => navigate(`/blogs/${blog.id}`)}
                >
                  View
                </button>

                <button
                  className="edit-btn"
                  onClick={() => navigate(`/edit/${blog.id}`)}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteBlog(blog.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
