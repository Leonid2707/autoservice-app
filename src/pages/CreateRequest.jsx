import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function CreateRequest() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [problem, setProblem] = useState("");

  const isEditMode = Boolean(id);

  useEffect(() => {
    if (isEditMode) {
      const requests = JSON.parse(localStorage.getItem("requests")) || [];
      const requestToEdit = requests.find(
        (request) => request.id === Number(id)
      );

      if (requestToEdit) {
        setBrand(requestToEdit.brand);
        setModel(requestToEdit.model);
        setYear(requestToEdit.year);
        setProblem(requestToEdit.problem);
      }
    }
  }, [id, isEditMode]);

  function handleSubmit() {
    const requests = JSON.parse(localStorage.getItem("requests")) || [];

    if (isEditMode) {
      const updatedRequests = requests.map((request) =>
        request.id === Number(id)
          ? {
              ...request,
              brand,
              model,
              year,
              problem,
            }
          : request
      );

      localStorage.setItem("requests", JSON.stringify(updatedRequests));
    } else {
      const newRequest = {
        id: Date.now(),
        brand,
        model,
        year,
        problem,
        status: "Ожидает",
      };

      localStorage.setItem("requests", JSON.stringify([...requests, newRequest]));
    }

    navigate("/my-requests");
  }

  return (
    <main className="page">
      <button
        className="back-button"
        onClick={() => navigate("/my-requests")}
      >
        ← Назад
      </button>

      <section className="auth-card">
        <h1>{isEditMode ? "Редактировать заявку" : "Создать заявку"}</h1>

        <input
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          placeholder="Марка авто"
        />

        <input
          value={model}
          onChange={(e) => setModel(e.target.value)}
          placeholder="Модель"
        />

        <input
          value={year}
          onChange={(e) => setYear(e.target.value)}
          placeholder="Год выпуска"
        />

        <textarea
          value={problem}
          onChange={(e) => setProblem(e.target.value)}
          placeholder="Опишите проблему"
        />

        <button onClick={handleSubmit}>
          {isEditMode ? "Сохранить изменения" : "Отправить заявку"}
        </button>
      </section>
    </main>
  );
}

export default CreateRequest;