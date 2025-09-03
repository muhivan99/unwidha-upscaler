import { useState, useEffect } from "react";
import Link from "next/link";

function Navbar({ toggleTheme, theme }) {
  return (
    <nav className="w-full flex justify-between items-center px-6 py-4 bg-black/40 backdrop-blur-md fixed top-0 z-50 border-b border-purple-800">
      <h1 className="text-2xl font-extrabold text-neon-purple tracking-widest">
        ⚡ UpscalerX
      </h1>
      <ul className="flex gap-6 text-sm font-semibold items-center">
        <li><Link href="/" className="hover:text-neon-green">Home</Link></li>
        <li><Link href="/features" className="hover:text-neon-cyan">Features</Link></li>
        <li><Link href="/about" className="hover:text-neon-purple">About</Link></li>
        <li>
          <button onClick={toggleTheme} className="ml-4 px-3 py-1 rounded-lg bg-purple-700 text-white text-xs font-bold">
            {theme === "dark" ? "🌞 Light" : "🌙 Dark"}
          </button>
        </li>
      </ul>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="mt-16 py-6 text-center text-sm text-gray-400 border-t border-purple-800">
      <p>⚡ Built with ❤️ | Powered by Imagine.art API | UpscalerX 2025</p>
    </footer>
  );
}

function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center space-x-2">
      <div className="w-4 h-4 rounded-full animate-bounce bg-purple-500"></div>
      <div className="w-4 h-4 rounded-full animate-bounce bg-green-400 [animation-delay:-0.2s]"></div>
      <div className="w-4 h-4 rounded-full animate-bounce bg-cyan-400 [animation-delay:-0.4s]"></div>
      <span className="ml-3 font-semibold">Upscaling...</span>
    </div>
  );
}

export default function Home() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [upscaledUrl, setUpscaledUrl] = useState(null);
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    if (theme === "dark") document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [theme]);

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  const handleUpload = (e) => setFile(e.target.files[0]);

  const handleUpscale = async () => {
    if (!file) return;
    setLoading(true);
    setUpscaledUrl(null);

    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const r = await fetch("/api/upscale", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ imageBase64: reader.result }),
        });
        if (!r.ok) throw new Error("Upscale failed");
        const blob = await r.blob();
        const url = URL.createObjectURL(blob);
        setUpscaledUrl(url);
      } catch (e) {
        alert("Upscale gagal. Coba lagi.");
      } finally {
        setLoading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="min-h-screen flex flex-col items-center bg-gradient-to-br from-gray-900 via-purple-900 to-black text-white">
      <Navbar toggleTheme={toggleTheme} theme={theme} />
      <main className="flex flex-col items-center justify-center flex-grow w-full p-6 pt-32">
        <h1 className="text-4xl font-extrabold mb-6 text-center tracking-wide text-neon-cyan">🚀 Futuristic Image Upscaler</h1>
        <div className="bg-gray-800/50 p-6 rounded-2xl shadow-lg w-full max-w-lg text-center">
          <input type="file" accept="image/*" onChange={handleUpload} className="block w-full mb-4 text-sm text-gray-300 file:bg-purple-600 file:text-white" />
          <button onClick={handleUpscale} disabled={loading || !file} className="w-full bg-purple-600 text-white py-3 rounded-xl font-bold shadow-lg">
            {loading ? <LoadingSpinner /> : "⚡ Upscale Now"}
          </button>
          {upscaledUrl && (
            <div className="mt-6 animate-fadeIn">
              <h2 className="text-lg font-semibold mb-2">Hasil Upscale:</h2>
              <img src={upscaledUrl} alt="Upscaled" className="rounded-lg border border-purple-500 shadow-md mx-auto" />
              <a href={upscaledUrl} download className="mt-4 inline-block bg-green-600 text-white py-2 px-4 rounded-xl shadow-md">⬇️ Download Hasil</a>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}