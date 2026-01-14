import { useParams } from "react-router-dom";
import { getModule } from "../api";

export default function Module() { 
  const { diplomaId, moduleId } = useParams();

  const { name, desc, lecturer, bio } = getModule({ diplomaId, moduleId });

  return (
    <>
      <h3>{name}</h3>
      <p>{desc}</p>

      <h4>{lecturer}</h4>
      <p>{bio}</p>
    </>
  );
}
