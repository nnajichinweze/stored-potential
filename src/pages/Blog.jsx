import { Link } from "react-router-dom";
import { posts } from "../data/posts";

function Blog() {
  return (
    <div className="bg-[#F4F4FB] text-[#141619] px-4 py-10 min-h-screen">
      <h2 className="text-2xl font-semibold text-[#2C2E3A] mb-8">
        Latest Posts
      </h2>

      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <Link
            to={`/post/${post.slug}`}
            key={post.slug}
            className="block bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition border border-[#E0E0EC]"
          >
            <h3 className="text-xl font-semibold mb-2">
              {post.title}
            </h3>
            <p className="text-sm text-[#2C2E3A] mb-4">
              {post.summary}
            </p>
            <div className="text-sm text-[#B3B4BD] mb-2">
              By {post.author} · {post.date}
            </div>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-sm px-3 py-1 border border-[#B3B4BD] rounded-full text-[#2C2E3A]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Blog;
