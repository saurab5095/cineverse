function Navbar() {
  return (
    <div className="flex justify-between items-center px-8 py-5 bg-black sticky top-0 z-50">

      <h1 className="text-3xl font-bold text-red-500">
        CineVerse
      </h1>

      <input
        type="text"
        placeholder="Search movies..."
        className="bg-zinc-900 px-4 py-2 rounded-xl outline-none"
      />

    </div>
  )
}

export default Navbar