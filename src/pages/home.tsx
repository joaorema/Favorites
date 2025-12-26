import Button_1 from "../componenets/button-1";

function Home() {
    return(
  <>
    <div className="min-h-screen w-full flex items-center justify-center bg-bg1 p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-md bg-white rounded-lg shadow-xl p-6 flex flex-col gap-6">
        <h2 className="text-2xl font-bold text-center text-gray-800">Favoritos</h2>

        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 text-center">Procurar Filmes</label>
          <Button_1></Button_1>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-700 text-center">Procurar Series</label>
            <Button_1></Button_1>
        </div>
      </div>
    </div>
  </>
  );
}

export default Home;
