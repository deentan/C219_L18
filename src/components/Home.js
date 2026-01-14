import featImg from "../assets/img-main.jpg";

export default function Home({ title }) {
  return (
    <div className="container">
      <img
        className="img-feat"
        src={featImg}
        alt="RP students"
      />

      <h1>{title}</h1>
      <p>
        Explore diplomas, browse modules, and register your interest in Republic Polytechnic's
        School of Infocomm.
      </p>
    </div>
  );
}
