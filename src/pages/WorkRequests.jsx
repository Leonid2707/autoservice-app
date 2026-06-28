import { useNavigate } from "react-router-dom";

function WorkRequests() {
  const navigate = useNavigate();

  const requests = JSON.parse(localStorage.getItem("requests")) || [];

  const workRequests = requests.filter(
    (request) => request.status === "В работе"
  );
  function finishRequest(id) {
  const updatedRequests = requests.map((request) =>
    request.id === id ? { ...request, status: "Завершено" } : request
  );

  localStorage.setItem("requests", JSON.stringify(updatedRequests));
  window.location.reload();
}

  return (
    <main className="page">
      <button
        className="back-button"
        onClick={() => navigate("/dashboard/service")}
      >
        ← Назад
      </button>

      <section className="auth-card">
        <h1>Заявки в работе</h1>

        {workRequests.length === 0 ? (
          <p>Пока заявок в работе нет.</p>
        ) : (
          <div className="dashboard-menu">
            {workRequests.map((request) => (
              <div className="request-card" key={request.id}>
                <h3>
                  {request.brand} {request.model}
                </h3>
                <p>Год: {request.year}</p>
                <p>Проблема: {request.problem}</p>
                <p>Статус: {request.status}</p>
                <button onClick={() => finishRequest(request.id)}>
  Завершить заявку
</button>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default WorkRequests;