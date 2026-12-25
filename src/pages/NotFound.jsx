import { useNavigate } from "react-router-dom";
import Button from "../components/Button.jsx";

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <main className="notfound">
      <span className="notfound-code">404</span>
      <h1>Page not found</h1>
      <p>The page you&rsquo;re looking for doesn&rsquo;t exist.</p>
      <Button variant="primary" onClick={() => navigate("/")}>
        Back to home
      </Button>
    </main>
  );
}
