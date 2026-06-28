import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <main className="page">
      <button className="language">RU</button>

      <section className="hero">
        <h1>Добро пожаловать!</h1>

        <div className="cards">
          <button
            className="role-card"
            onClick={() => navigate("/auth/service")}
          >
            <div className="icon"></div>
            <h2>Я СТО</h2>
            <span>→</span>
          </button>

          <button
            className="role-card"
            onClick={() => navigate("/auth/driver")}
          >
            <div className="icon"></div>
            <h2>Я водитель</h2>
            <span>→</span>
          </button>
        </div>
      </section>
    </main>
  );
}

export default Home;