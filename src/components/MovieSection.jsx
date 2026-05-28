const movies = [
  {
    title: "Interstellar",
    image:
      "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
  },

  {
    title: "Batman",
    image:
      "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
  },

  {
    title: "Avengers",
    image:
      "https://image.tmdb.org/t/p/w500/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg",
  },
]

function MovieSection() {
  return (
    <div className="p-8">

      <h2 className="text-3xl font-bold mb-6">
        Trending Movies
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {movies.map((movie, index) => (
          <div
            key={index}
            className="bg-zinc-900 rounded-2xl overflow-hidden hover:scale-105 transition duration-300"
          >

            <img
              src={movie.image}
              alt={movie.title}
              className="w-full h-[400px] object-cover"
            />

            <div className="p-4">
              <h3 className="text-2xl font-semibold">
                {movie.title}
              </h3>
            </div>

          </div>
        ))}

      </div>
    </div>
  )
}

export default MovieSection