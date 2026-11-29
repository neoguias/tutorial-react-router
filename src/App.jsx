import { Route, Routes } from 'react-router';

import PaginaInicio from './paginas/PaginaInicio';
import PaginaUsuario from './paginas/PaginaUsuario';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<PaginaInicio />} />
      <Route path="/:nombre" element={<PaginaUsuario />} />
    </Routes>
  );
}
