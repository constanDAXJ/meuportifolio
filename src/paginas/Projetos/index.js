import React from 'react';
import styles from './Projetos.module.css';
import { Link } from 'react-router-dom';

const projetos = [
  {
    id: 1,
    titulo: 'Beat Factory',
    descricao: 'Estúdio de produção musical dedicado a apoiar músicos independentes.',
    img: './assets/bf.png', // imagem de exemplo
  },
  {
    id: 2,
    titulo: 'NBA 2K24',
    descricao: 'Jogue como uma estrela! Jogue o 2k24 e se sinta dentro das quadras.',
    img: './assets/nba2k24.png', // capa de jogo exemplo
  },
  {
    id: 3,
    titulo: 'Biblioteca de Filmes',
    descricao: 'Sua biblioteca está vazia. Adicione filmes!',
    img: './assets/biblioteca.png', // imagem de exemplo
  },
];

const Projetos = () => {
  return (
    <div className={styles.container}>
      {projetos.map((projeto) => (
        <div key={projeto.id} className={styles.card}>
          <div className={styles.imageContainer}>
            <img src={projeto.img} alt={projeto.titulo} className={styles.image} />
          </div>
          <div className={styles.content}>
            <h3 className={styles.titulo}>{projeto.titulo}</h3>
            <p className={styles.descricao}>{projeto.descricao}</p>
            <Link to={`/projetos/${projeto.id}`}>
              <button className={styles.botao}>Ver Projeto</button>
            </Link>
 
          </div>
        </div>
      ))}
    </div>
  );
};

export default Projetos;