export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black text-white p-10 animate-fadeIn">
      <h1 className="text-4xl font-bold mb-6 text-neon-purple">ℹ️ About UpscalerX</h1>
      <p className="text-lg leading-relaxed mb-4">
        <span className="text-neon-green">UpscalerX</span> adalah aplikasi web futuristik
        yang memanfaatkan <span className="text-neon-cyan">Imagine.art API</span> untuk
        memperbesar gambar tanpa mengurangi kualitas.
      </p>
      <p className="text-lg leading-relaxed mb-4">
        Dibangun dengan ❤️ menggunakan <span className="text-neon-purple">Next.js</span> +
        <span className="text-neon-cyan"> TailwindCSS</span>, siap untuk kreator, desainer,
        dan siapa saja yang butuh gambar resolusi tinggi dalam hitungan detik.
      </p>
      <p className="text-lg">🚀 Deploy mudah di Vercel, user friendly, dan penuh efek neon!</p>
    </div>
  );
}