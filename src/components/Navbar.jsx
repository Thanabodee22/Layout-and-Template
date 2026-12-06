import { NavLink } from "react-router-dom"

function Navbar() {
  const menus = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ]

  return (
    <nav className="bg-teal-900 text-white">
      <div className="mx-auto max-w-6xl px-6">
        <ul className="flex flex-wrap gap-2 py-2">
          {menus.map((menu) => (
            <li key={menu.path}>
                <NavLink to={menu.path}>
              <span
                className="block rounded-md px-4 py-2
                           hover:bg-teal-700"
              >
                {menu.name}
              </span>
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

export default Navbar