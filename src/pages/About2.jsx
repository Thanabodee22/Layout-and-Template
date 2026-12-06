import MainLayout from '../layouts/MainLayout'
import PageTitle from '../components/PageTitle'

const About2 = () => {
  return (
     <MainLayout>

      <PageTitle
        title="About Us"
        description="Get to know our company."
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

        <section className="rounded-lg bg-white p-6 shadow-sm">
          <h3 className="text-xl font-bold text-teal-700">
            Our Company
          </h3>

          <p className="mt-3 text-gray-600">
            Green Horizon Solutions provides digital
            technology services for businesses and
            organizations.
          </p>
        </section>

        <section className="rounded-lg bg-white p-6 shadow-sm">
          <h3 className="text-xl font-bold text-teal-700">
            Our Mission
          </h3>

          <p className="mt-3 text-gray-600">
            Our mission is to deliver reliable and
            innovative technology solutions that
            create long-term value.
          </p>
        </section>

      </div>

    </MainLayout>
  )
}

export default About2