function Home() {
  return (
    <div className="min-h-screen bg-pink-50 p-10">
      <h1 className="text-5xl text-pink-700 mb-6">
        Velvet Diary 🌸
      </h1>

      <div className="bg-white p-6 rounded-3xl shadow-xl">
        <textarea
          placeholder="Write your thoughts..."
          className="w-full border rounded-2xl p-4 h-40"
        />

        <input
          type="text"
          placeholder="Paste Spotify song link..."
          className="w-full border rounded-2xl p-4 mt-4"
        />

        <button className="bg-pink-600 text-white px-6 py-3 rounded-full mt-4">
          Post Thought 💕
        </button>
      </div>
    </div>
  );
}

export default Home;