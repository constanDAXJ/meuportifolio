import { useParams, Link } from "react-router-dom";
import styles from "./ProjetoDetalhe.module.css";

function ProjetosDetalhe() {
  const { id } = useParams();

  const detalhes = {
    1: {
      titulo: "Beat Factory",
      descricao: "O site da Beat Factory é uma plataforma digital dedicada a oferecer serviços de produção musical de alta qualidade. Seu objetivo principal é conectar músicos, artistas e produtores musicais, proporcionando um ambiente onde eles podem criar, colaborar e transformar suas ideias em faixas profissionais. Na página, os visitantes encontram informações sobre os serviços oferecidos, como gravação, mixagem, masterização e produção de beats personalizados. Além disso, há uma galeria de trabalhos anteriores que demonstra o talento e a versatilidade da equipe, além de depoimentos de clientes satisfeitos. O site também possui uma seção de contato, onde os interessados podem solicitar orçamentos ou agendar sessões de produção musical.Com um design moderno e intuitivo, o site da Beat Factory busca transmitir a criatividade, inovação e profissionalismo que a marca representa, facilitando o acesso a serviços de produção musical de alta qualidade para músicos de todos os estilos e níveis de experiência.",
      imagem: "/assets/beatfactory.jpg",
      gif: "/assets/veigh.gif", 
    },
    2: {
      titulo: "NBA 2K24",
      descricao: "O projeto NBA 2K24 é uma plataforma interativa que permite aos fãs de basquete vivenciar a experiência do jogo de forma imersiva e divertida. O site oferece informações sobre o jogo, incluindo novidades, trailers, recursos e modos de jogo, além de proporcionar uma interface atraente e de fácil navegação para os usuários.Os visitantes podem explorar detalhes sobre os jogadores, equipes e atualizações mais recentes, além de acompanhar eventos e campeonatos relacionados ao NBA 2K24. A plataforma também inclui recursos de comunidade, onde os fãs podem trocar dicas, compartilhar suas jogadas e participar de fóruns de discussão. Com um design moderno inspirado na estética esportiva, o site busca envolver os jogadores e entusiastas do basquete, oferecendo uma experiência digital que reflete a emoção e a competitividade do universo do NBA 2K24, incentivando a interação e o engajamento com o universo do basquete virtual.",
      imagem: "/assets/nba.jpg",
      gif: "/assets/yeah.gif",
    },
    3: {
      titulo: "Biblioteca de Filmes",
      descricao: "Uma biblioteca de filmes é uma plataforma digital ou física que reúne uma vasta coleção de filmes, séries e vídeos de diferentes gêneros, épocas e estilos. Ela funciona como um arquivo organizado, permitindo aos usuários pesquisar, acessar e assistir a conteúdos audiovisuais de forma prática e eficiente. No ambiente digital, a biblioteca de filmes oferece recursos como filtros por gênero, ano, diretor ou classificação, além de opções de streaming ou download. Essas plataformas podem incluir também resenhas, trailers, informações sobre os filmes e recomendações personalizadas, proporcionando uma experiência completa para os amantes de cinema. Seja uma biblioteca física em uma instituição de ensino ou uma plataforma online de streaming, ela tem como objetivo promover o acesso ao conhecimento e ao entretenimento, ajudando os usuários a explorar diferentes culturas, histórias e estilos cinematográficos de forma fácil e acessível.",
      imagem: "/assets/bbzao.jpg",
      gif: "/assets/groot.gif",
    },
  };

  const projeto = detalhes[id];

  return (
    <div className={styles.detalhe}>
      <h1>{projeto?.titulo}</h1>
      <img src={projeto?.imagem} alt={projeto?.titulo} style={{ width: '100%', maxWidth: '600px' }} />
      <p>{projeto?.descricao}</p>
      <img src={projeto?.gif} alt={`${projeto?.titulo} gif`} style={{ width: '100%', maxWidth: '600px' }} />
      <Link to="/projetos">
        <button className={styles.botao}>Voltar</button>
      </Link>
    </div>
  );
}

export default ProjetosDetalhe;