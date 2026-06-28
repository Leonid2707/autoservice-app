import { useNavigate } from "react-router-dom";

function ServiceRequests() {
  const navigate = useNavigate();
  const requests = JSON.parse(localStorage.getItem("requests")) || [];
  const newRequests = requests.filter(
  (request) => request.status === "Ожидает"
);
  function acceptRequest(id) {
  const updatedRequests = requests.map((request) =>
    request.id === id ? { ...request, status: "В работе" } : request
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
        <h1>Новые заявки</h1>

        {newRequests.length === 0 ? (
          <p>Пока новых заявок нет.</p>
        ) : (
          <div className="dashboard-menu">
            {newRequests.map((request) => (
              <div
  className="request-card"
  key={request.id}
  onClick={() => navigate(`/request/${request.id}`)}
  style={{ cursor: "pointer" }}
>
                <h3>
                  {request.brand} {request.model}
                </h3>
                <p>Год: {request.year}</p>
                <p>Проблема: {request.problem}</p>
                <p>Статус: {request.status}</p>

                <button onClick={() => acceptRequest(request.id)}>
  Принять заявку
</button>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default ServiceRequests;