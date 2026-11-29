import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';

export default function PaginaUsuario() {
  const { nombre } = useParams();
  const [usuario, setUsuario] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controlador = new AbortController();

    setUsuario(null);
    setError(false);

    fetch(`https://api.github.com/users/${nombre}`, { signal: controlador.signal })
      .then((respuesta) => {
        if (!respuesta.ok) {
          throw new Error(`Error ${respuesta.status}`);
        }

        return respuesta.json();
      })
      .then(setUsuario)
      .catch((e) => {
        if (e.name !== 'AbortError') {
          setError(true);
        }
      });

    return () => controlador.abort();
  }, [nombre]);

  if (error) {
    return (
      <div className="container py-4">
        <p>No se ha podido cargar el usuario {nombre}.</p>
        <Link to="/">Volver</Link>
      </div>
    );
  }

  if (!usuario) {
    return <div className="container py-4">Cargando...</div>;
  }

  return (
    <div className="container py-4">
      <h1>{usuario.login}</h1>
      <table className="table">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Localización</th>
            <th>Web</th>
            <th>Seguidores</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{usuario.name}</td>
            <td>{usuario.location}</td>
            <td>
              <a href={usuario.blog}>{usuario.blog}</a>
            </td>
            <td>{usuario.followers}</td>
          </tr>
        </tbody>
      </table>
      <Link to="/">Volver</Link>
    </div>
  );
}
