import MainLayout from '../layouts/MainLayout'

function Home() {
  return (
    <MainLayout>

      <section className="rounded-xl
                          px-6 py-16 text-center">

        <h2 className="text-3xl font-bold
                       text-amber-900 md:text-4xl">
          Morning Bake
        </h2>

        <p className="mx-auto mt-4 max-w-2xl
                      text-teal-800">
          <img src="public/images/home.jpeg" alt="" />
        </p>

        <button className="mt-6 rounded-lg bg-amber-900
                           px-6 py-3 text-white
                           hover:bg-teal-800">
          View Products
        </button>
        
      </section>

    </MainLayout>
  )
}

export default Home