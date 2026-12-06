import MainLayout from '../layouts/MainLayout'

function Home() {
  return (
    <MainLayout>

      <section className="rounded-xl bg-teal-100
                          px-6 py-16 text-center">

        <h2 className="text-3xl font-bold
                       text-teal-900 md:text-4xl">
          Technology for a better future
        </h2>

        <p className="mx-auto mt-4 max-w-2xl
                      text-teal-800">
          We help businesses grow with innovative
          digital solutions.
        </p>

        <button className="mt-6 rounded-lg bg-teal-700
                           px-6 py-3 text-white
                           hover:bg-teal-800">
          Explore Our Services
        </button>

      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-bold">
          Welcome to Green Horizon
        </h2>

        <p className="mt-3 text-gray-600">
          We provide technology solutions that help
          organizations work smarter and achieve
          their business goals.
        </p>
      </section>

    </MainLayout>
  )
}

export default Home