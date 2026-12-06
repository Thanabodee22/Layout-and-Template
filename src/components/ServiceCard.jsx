function ServiceCard({ name, description, icon }) {
  return (
    <article className="rounded-lg bg-white p-6
                        shadow-sm transition-shadow
                        hover:shadow-md">

      <div className="mb-4 text-4xl">
        {icon}
      </div>

      <h3 className="text-xl font-bold text-teal-700">
        {name}
      </h3>

      <p className="mt-3 text-gray-600">
        {description}
      </p>

    </article>
  )
}

export default ServiceCard