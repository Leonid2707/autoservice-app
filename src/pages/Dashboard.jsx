import { useNavigate, useParams } from "react-router-dom";

function Dashboard          () {
  const navigate = useNavigate();
  const { role } = useParams();

  const isService = role === "service";

  return (
    <main className="page">
      <button className="back-button" onClick={() => navigate("/")}>
        ← На главную
      </button>

      <section className="dashboard">
        <div className="dashboard-header">
          <h1>{isService ? "Кабинет СТО" : "Кабинет водителя"}</h1>
          <p>Вы вошли как гость</p>
        </div>

        <div className="dashboard-grid">
          {isService ? (
            <>
              <button
  className="dashboard-item"
  onClick={() => navigate("/service-requests")}
>
  Новые заявки
</button>
              <button
  className="dashboard-item"
  onClick={() => navigate("/work-requests")}
>
  Заявки в работе
</button>
              <button className="dashboard-item">Сообщения</button>
              <button
  className="dashboard-item"
  onClick={() => navigate("/service-profile")}
>
  Профиль СТО
</button>
            </>
) : (
  <>
    <button
      className="dashboard-item"
      onClick={() => navigate("/create-request")}
    >
      Создать заявку
    </button>

    <button
      className="dashboard-item"
      onClick={() => navigate("/my-requests")}
    >
      Мои заявки
    </button>

    <button className="dashboard-item">
      Сообщения
    </button>

    <button className="dashboard-item">
      Профиль
    </button>
  </>

          )}
        </div>
      </section>
    </main>
  );
}

export default Dashboard;