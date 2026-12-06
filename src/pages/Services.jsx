import MainLayout from '../layouts/MainLayout'
import PageTitle from '../components/PageTitle'
import ServiceCard from '../components/ServiceCard'

function Services() {
  const services = [
    {
      id: 1,
      name: 'Web Development',
      description: 'Modern websites and web applications.',
      icon: '💻',
    },
    {
      id: 2,
      name: 'Data Analytics',
      description: 'Transform your data into business insights.',
      icon: '📊',
    },
    {
      id: 3,
      name: 'IT Consulting',
      description: 'Technology advice for your business.',
      icon: '💡',
    },
    {
      id: 4,
      name: 'Cloud Solutions',
      description: 'Flexible and scalable cloud services.',
      icon: '☁️',
    },
    {
      id: 5,
      name: 'Cybersecurity',
      description: 'Protect your systems and business data.',
      icon: '🔒',
    },
    {
      id: 6,
      name: 'AI Solutions',
      description: 'Intelligent solutions for modern businesses.',
      icon: '🤖',
    },
  ]

  return (
    <MainLayout>

      <PageTitle
        title="Our Services"
        description="Explore our technology solutions."
      />

      <div className="grid grid-cols-1 gap-6
                      sm:grid-cols-2 lg:grid-cols-3">

        {services.map((service) => (
          <ServiceCard
            key={service.id}
            name={service.name}
            description={service.description}
            icon={service.icon}
          />
        ))}

      </div>

    </MainLayout>
  )
}

export default Services