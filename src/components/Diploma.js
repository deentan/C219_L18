import { useParams, NavLink, Outlet } from "react-router-dom";
import { getDiploma } from "../api";

export default function Diploma() {
  const { diplomaId } = useParams();
  const diploma = getDiploma(diplomaId);

  return (
    <>
      <h2>{diploma.name} Modules</h2>

      <ul className="session-list">
        {diploma.modules.map(mod => (
          <li className="session" key={mod.id}>
            <NavLink 
              className={({ isActive }) => isActive ? "session-active" : null}
              to={mod.id}>
              <p className="session-name">{mod.name}</p>
              <p>{mod.lecturer}</p>
            </NavLink>
          </li>
        ))}
      </ul>

      <Outlet />
    </>
  );
}
