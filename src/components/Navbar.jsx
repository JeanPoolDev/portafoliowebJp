import dayjs from "dayjs";
import 'dayjs/locale/es';

dayjs.locale('es');

import { navIcons, navLinks } from "@constants"

const Navbar = () => {
  return (
    <nav>
      <div>
        <img src="/images/logo.svg" alt="logo" />
        <p className="font-bold">Portafolio de Jean Pool</p>

        <ul>
          {navLinks && navLinks.map(({ id, name }) => (
            <li key={id}>
              <p>{name}</p>
            </li>
          ))}
        </ul>

      </div>
      <div>
        <ul>
          {navIcons && navIcons.map(({ id, img }) => (
            <li key={id}>
              <img src={img} alt={`icon-${id}`} className="icon-hover" />
            </li>
          ))}
        </ul>
        <time>{dayjs().format('YYYY-MM-DD HH:mm A')}</time>
      </div>
    </nav>
  )
}

export default Navbar