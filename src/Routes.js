import { BrowserRouter, Routes, Route } from "react-router-dom";
import Capa from "./paginas/Capa";
import Menu from "./componentes/Menu";
import Banner from "./componentes/Banner";
import Rodape from "./componentes/Rodape";
import SobreMim from "./paginas/SobreMim";
import Projetos from "./paginas/Projetos";
import Contato from "./paginas/Contato";
import ProjetosDetalhe from "./paginas/ProjetoDetalhe";


function AppRoutes() {
  return (
    <BrowserRouter>
      <Menu />
      <Banner />
      
      <Routes>
        <Route path="/" element={<Capa />} />
        <Route path="/sobremim" element={<SobreMim />} />
        <Route path="/projetos" element={<Projetos />} />
        <Route path="/projetos/:id" element={<ProjetosDetalhe />} />
        <Route path="/contato" element={<Contato />} />
      </Routes>
      <Rodape />
    </BrowserRouter>
  );
}

export default AppRoutes;
