import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import Blog from "./pages/Blog.jsx";
import Post from "./pages/Post.jsx";
import NotFound from "./pages/NotFound.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#F4F4FB] text-[#141619] font-sans">
        <Header />
        <main className="p-6 max-w-6xl mx-auto">
          <Routes>
            <Route path="/" element={<Blog />} />
            <Route path="/post/:slug" element={<Post />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <footer className="mt-16 border-t border-[#B3B4BD]">
          <div className="max-w-6xl mx-auto px-4 py-6 text-center text-[#B3B4BD] text-sm">
            © {new Date().getFullYear()} My Personal Blog. All Rights Reserved.&nbsp;·&nbsp;
            <a href="https://twitter.com" className="inline-block px-3 py-1 rounded-full border border-[#B3B4BD] hover:bg-[#2C2E3A] hover:text-white transition">Twitter</a>&nbsp;·&nbsp;
            <a href="https://github.com" className="inline-block px-3 py-1 rounded-full border border-[#B3B4BD] hover:bg-[#2C2E3A] hover:text-white transition">GitHub</a>&nbsp;·&nbsp;
            <a href="https://linkedin.com" className="inline-block px-3 py-1 rounded-full border border-[#B3B4BD] hover:bg-[#2C2E3A] hover:text-white transition">LinkedIn</a>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
