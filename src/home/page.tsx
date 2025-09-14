const Home = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-8 p-4 bg-yellow-50">
      <h1 className="text-[#d66520] text-5xl font-bold text-center">
        Grattis Aida!!!
      </h1>
      <img
        src="/image/pic1.jpg"
        alt="Grattis Aida"
        className="w-full max-w-md rounded-xl shadow-lg border-4 border-[#d66520] object-cover"
      />
    </div>
  );
};

export default Home;