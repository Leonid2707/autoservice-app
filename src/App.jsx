import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import AuthChoice from "./pages/AuthChoice";
import Dashboard from "./pages/Dashboard";
import CreateRequest from "./pages/CreateRequest";
import MyRequests from "./pages/MyRequests";
import ServiceRequests from "./pages/ServiceRequests";
import WorkRequests from "./pages/WorkRequests";
import CompletedRequests from "./pages/CompletedRequests";
import ServiceProfile from "./pages/ServiceProfile";
import RequestDetails from "./pages/RequestDetails";
import "./App.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/auth/:role" element={<AuthChoice />} />
      <Route path="/dashboard/:role" element={<Dashboard />} />
      <Route path="/edit-request/:id" element={<CreateRequest />} />
      <Route path="/create-request" element={<CreateRequest />} />
      <Route path="/my-requests" element={<MyRequests />} />
      <Route path="/service-requests" element={<ServiceRequests />} />
      <Route path="/work-requests" element={<WorkRequests />} />
      <Route path="/completed-requests" element={<CompletedRequests />} />
      <Route path="/service-profile" element={<ServiceProfile />} />
      <Route path="/request-details/:id" element={<RequestDetails />} />
    </Routes>
  );
}

export default App;