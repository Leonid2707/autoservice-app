import { useNavigate, useParams } from "react-router-dom";

function RequestDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const requests = JSON.parse(localStorage.getItem("requests")) || [];
  const request = requests.find((item) => item.id === Number(id));

  function updateStatus(newStatus) {
    const updatedRequests = requests.map((item) =>
      item.id === Number(id) ? { ...item, status: newStatus } : item
    );

    localStorage.setItem("requests", JSON.stringify(updatedRequests));
    navigate(-1);
  }

  if (!request) {
    return (
      <main className="page">
        <button className="back-button" onClick={() => navigate(-1)}>
          ← Назад
        </button>

        <section className="auth-card">
          <h1>Заявка не найдена</h1>
        </section>
      </main>
    );
  }

  return (
    <main className="page">
      <button className="back-button" onClick={() => navigate(-1)}>
        ← Назад
      </button>

      <section className="auth-card">
        <h1>Детали заявки</h1>

        <div className="request-card">
          <h3>
            {request.brand} {request.model}
          </h3>

          <p>Год: {request.year}</p>
          <p>Проблема: {request.problem}</p>
          <p>Статус: {request.status}</p>
        </div>

        {request.status === "Ожидает" && (
          <button onClick={() => updateStatus("В работе")}>
            Принять заявку
          </button>
        )}

        {request.status === "В работе" && (
          <button onClick={() => updateStatus("Завершено")}>
            Завершить заявку
          </button>
        )}
      </section>
    </main>
  );
}

export default RequestDetails;