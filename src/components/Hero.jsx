function Hero() {
  return (
    <div
      className="h-[70vh] bg-cover bg-center flex items-center px-10"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba')",
      }}
    >

      <div className="max-w-xl">

        <h1 className="text-6xl font-bold">
          Unlimited Movies,
          TV Shows & More
        </h1>

        <p className="mt-5 text-gray-300">
          Explore trending entertainment content beautifully.
        </p>

        <button className="mt-6 bg-red-600 px-6 py-3 rounded-xl hover:bg-red-700">
          Explore Now
        </button>

      </div>
    </div>
  )
}

export default Hero