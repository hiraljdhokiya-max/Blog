import { useEffect, useState } from "react";
import { supabase } from "../Services/Supabase";
import { useNavigate } from "react-router-dom";

export default function Blogs() {
  const [blogs, setBlogs] = useState([]);

  const navigate = useNavigate();

  // FETCH BLOGS
  async function fetchBlogs() {
    // SUPABASE BLOGS
    const { data: supabaseBlogs, error } = await supabase
      .from("blogs")
      .select("*")
      .order("id", { ascending: false });

    // API BLOGS
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");

    const apiBlogs = await response.json();

    // LIMIT API BLOGS
    const limitedApiBlogs = apiBlogs.slice(0, 10);

    // COMBINE BOTH
    const allBlogs = [...(supabaseBlogs || []), ...limitedApiBlogs];

    if (!error) {
      setBlogs(allBlogs);
    }
  }

  useEffect(() => {
    fetchBlogs();
  }, []);

  return (
    <div className="blogs-pages">
      <h1 className="blogs-heading">All Blogs</h1>

      <div className="blog-container">
        {blogs.map((blog, index) => (
          <div className="blog-card" key={blog.id || index}>
            <img
              src={`https://picsum.photos/300/200?random=${blog.id}`}
              alt="blog"
            />

            <h2>{blog.title}</h2>

            <p>{blog.body?.slice(0, 100)}...</p>

            <button onClick={() => navigate(`/blogs/${blog.id}`)}>
              Read more
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
