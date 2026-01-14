import { useLocation } from "react-router-dom";

export default function Confirmation() {
  const { state } = useLocation();

  return (
    <div className="container">
      <h1>Thank You!</h1>
      {state && (
        <>
          <p>{state.name}, your interest has been registered.</p>
          <p>
            More details have been sent to <strong>{state.email}</strong>.
          </p>
        </>
      )}
    </div>
  );
}
