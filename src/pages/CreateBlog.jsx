import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../Services/Supabase";

export default function CreateBlog() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const navigate = useNavigate();

  async function handleCreate() {
    // validation
    if (!title || !body) {
      alert("Please fill all fields");
      return;
    }

    const { error } = await supabase.from("blogs").insert([
      {
        title,
        body,
      },
    ]);

    if (error) {
      console.log(error);
    } else {
      navigate("/dashboard");
    }
  }

  return (
    <div className="blog-form-page">
      <form className="blog-form">
        <h1 className="form-title">Create Blog</h1>

        <input
          className="blog-input"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="blog-textarea"
          placeholder="Body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />

        <button
          className="blog-submit-btn"
          type="button"
          onClick={handleCreate}
        >
          Create
        </button>
      </form>
    </div>
  );
}
