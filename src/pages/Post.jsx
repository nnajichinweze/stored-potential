import { useParams } from "react-router-dom";
import { posts } from "../data/posts.js";
import ReactMarkdown from "react-markdown";

function Post() {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);

  if (!post) return <p className="text-center text-red-600 font-semibold">Post not found.</p>;

  return (
    <div className="prose prose-lg max-w-none px-4 py-6 bg-[#F4F4FB] text-[#141619]">
      <h1 className="text-2xl font-bold text-[#2C2E3A] mb-4">

        {post.title}
      </h1>

      <div className="text-sm text-[#2C2E3A] mb-6">
        <span className="mr-4">By {post.author}</span>
        <span className="">{post.date}</span>
      </div>

      <article className="prose max-w-none text-[#141619]">
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </article>

      <div className="mt-6 flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <span
            key={tag}
            className="text-sm px-3 py-1 border border-[#B3B4BD] rounded-full text-[#2C2E3A] bg-white shadow-sm"
          >
            #{tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export default Post;
