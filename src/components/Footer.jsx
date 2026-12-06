function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-teal-900 text-teal-100">
      <div className="mx-auto max-w-6xl px-6 py-6
                      text-center">

        <p className="font-semibold text-white">
          Green Horizon Solutions
        </p>

        <p className="mt-1 text-sm">
          Bangkok, Thailand
        </p>

        <p className="mt-3 text-sm">
          &copy; {year} Green Horizon Solutions.
          All rights reserved.
        </p>

      </div>
    </footer>
  )
}

export default Footer