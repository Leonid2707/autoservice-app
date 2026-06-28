import { useNavigate } from "react-router-dom";

function ServiceProfile() {
  const navigate = useNavigate();

  return (
    <main className="page">
      <button
        className="back-button"
        onClick={() => navigate("/dashboard/service")}
      >
        ← Назад
      </button>

      <section className="auth-card">
        <h1>Профиль СТО</h1>

        <div className="dashboard-menu">
          <button
            className="dashboard-item"
            onClick={() => navigate("/completed-requests")}
          >
            Завершенные заявки
          </button>

          <button className="dashboard-item">
            Отзывы
          </button>

          <button className="dashboard-item">
            Настройки
          </button>
        </div>
      </section>
    </main>
  );
}

export default ServiceProfile;