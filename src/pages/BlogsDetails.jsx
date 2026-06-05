import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { supabase } from "../Services/Supabase";

export default function BlogDetails() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [blog, setBlog] = useState(null);

  // FETCH BLOG
  async function fetchBlog() {
    // 1️⃣ TRY SUPABASE
    const { data, error } = await supabase
      .from("blogs")
      .select("*")
      .eq("id", id)
      .single();

    // IF FOUND IN SUPABASE
    if (data) {
      setBlog(data);
      return;
    }

    // 2️⃣ FETCH FROM API
    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}`,
      );

      const apiBlog = await response.json();

      setBlog(apiBlog);
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    fetchBlog();
  }, []);

  // LOADING
  if (!blog) {
    return <h1>Loading...</h1>;
  }

  return (
    <div className="blog-details-page">
      {/* IMAGE */}
      <img
        className="details-image"
        src={`https://picsum.photos/900/400?random=${blog.id}`}
        alt="blog"
      />

      {/* CONTENT */}
      <div className="details-content">
        <h1 className="details-title">{blog.title}</h1>

        <p className="details-date">Published Blog</p>

        <p className="details-body">{blog.body}</p>

        {/* BACK BUTTON */}
        <button className="back-btn" onClick={() => navigate("/blogs")}>
          Back
        </button>
      </div>
    </div>
  );
}
