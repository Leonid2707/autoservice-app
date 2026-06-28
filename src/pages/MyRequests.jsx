import { useNavigate } from "react-router-dom";

function MyRequests() {
  const navigate = useNavigate();

  const requests = JSON.parse(localStorage.getItem("requests")) || [];

function deleteRequest(id) {
  const updatedRequests = requests.filter((request) => request.id !== id);
  localStorage.setItem("requests", JSON.stringify(updatedRequests));
  window.location.reload();
}

  return (
    <main className="page">
      <button
        className="back-button"
        onClick={() => navigate("/dashboard/driver")}
      >
        ← Назад
      </button>

      <section className="auth-card">
        <h1>Мои заявки</h1>

        {requests.length === 0 ? (
          <p>Пока заявок нет.</p>
        ) : (
          <div className="dashboard-menu">
            {requests.map((request) => (
              <div className="request-card" key={request.id}>
                <h3>
                  {request.brand} {request.model}
                </h3>
                <p>Год: {request.year}</p>
                <p>Проблема: {request.problem}</p>
                <p>Статус: {request.status}</p>
                <button onClick={() => deleteRequest(request.id)}>
  Удалить заявку
</button>
<button onClick={() => navigate(`/edit-request/${request.id}`)}>
  Редактировать
</button>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default MyRequests;