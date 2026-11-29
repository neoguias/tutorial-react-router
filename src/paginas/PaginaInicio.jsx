import { Link } from 'react-router';

export default function PaginaInicio() {
  return (
    <div className="container py-4">
      <h1>Página de inicio</h1>
      <p>
        <Link to="/edulazaro">Proyectos de Edu</Link>
      </p>
    </div>
  );
}
