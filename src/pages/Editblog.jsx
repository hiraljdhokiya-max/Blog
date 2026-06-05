import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { supabase } from "../Services/Supabase";

export default function Editblog() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  // GET BLOG
  async function getBlog() {
    const { data } = await supabase
      .from("blogs")
      .select("*")
      .eq("id", id)
      .single();

    setTitle(data.title);
    setBody(data.body);
  }

  useEffect(() => {
    getBlog();
  }, []);

  // UPDATE BLOG
  async function handleUpdate() {
    await supabase.from("blogs").update({ title, body }).eq("id", id);

    navigate("/dashboard");
  }

  return (
    <div className="edit-page">
      <div className="edit-container">
        {/* BACK BUTTON */}
        <button className="back-btn" onClick={() => navigate("/dashboard")}>
          ← Back
        </button>

        <h1 className="edit-title">Edit Blog</h1>

        <input
          type="text"
          className="edit-input"
          placeholder="Enter blog title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="edit-textarea"
          placeholder="Write your blog..."
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />

        <button className="edit-btn" onClick={handleUpdate}>
          Update Blog
        </button>
      </div>
    </div>
  );
}
