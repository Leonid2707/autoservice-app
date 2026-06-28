import { useNavigate } from "react-router-dom";

function CompletedRequests() {
  const navigate = useNavigate();

  const requests = JSON.parse(localStorage.getItem("requests")) || [];

  const completedRequests = requests.filter(
    (request) => request.status === "Завершено"
  );

  return (
    <main className="page">
      <button
        className="back-button"
        onClick={() => navigate("/dashboard/service")}
      >
        ← Назад
      </button>

      <section className="auth-card">
        <h1>Завершенные заявки</h1>

        {completedRequests.length === 0 ? (
          <p>Пока завершенных заявок нет.</p>
        ) : (
          <div className="dashboard-menu">
            {completedRequests.map((request) => (
              <div className="request-card" key={request.id}>
                <h3>
                  {request.brand} {request.model}
                </h3>
                <p>Год: {request.year}</p>
                <p>Проблема: {request.problem}</p>
                <p>Статус: {request.status}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default CompletedRequests;