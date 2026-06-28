import { useNavigate, useParams } from "react-router-dom";

function AuthChoice() {
  const navigate = useNavigate();
  const { role } = useParams();

  const roleTitle = role === "service" ? "Я СТО" : "Я водитель";

  return (
    <main className="page">
      <button className="back-button" onClick={() => navigate("/")}>
        ← Назад
      </button>

      <section className="auth-card">
        <h1>{roleTitle}</h1>

        <button>Войти</button>
        <button>Регистрация</button>

        <button
          className="guest-button"
          onClick={() => navigate(`/dashboard/${role}`)}
        >
          Продолжить как гость
        </button>
      </section>
    </main>
  );
}

export default AuthChoice;