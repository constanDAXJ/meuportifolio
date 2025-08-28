import React from 'react';
import styles from './SobreMim.module.css';

const SobreMim = () => {
  return (
    <div className={styles.container}>
      <div className={styles.imagemLateral}>
        <img src="./assets/predador.jpg" alt="Imagem Esquerda" className={styles.imagem} />
      </div>

      <div className={styles.conteudo}>
        <h1 className={styles.titulo}>Sobre Mim</h1>
        <p>
          Um dia a cegonha percebeu que era muito dificil me jogar pelo telhado de casa, então Guilherme Constantino Nascimento
          passou a formula de uma especie de veiculo em 2007, e assim surgiram os carros, antes era tudo invejoso, quando chegou
          não tinhamos mais duvidas, o rei de pedercity chegou, o famoso Constan, aos 17 anos é um gigante desenvolvedor, ele pratica todos
          os esportes, e não é bom em nenhum, mas o importante é tentar,= né, pelo menos ele namora, e é isso que importa, ele também tem 
          um bobbie goods com todas as canetas, CHOREM RIVAIS.
        </p>
      </div>

      <div className={styles.imagemLateral}>
        <img src="./assets/caça.jpg" alt="Imagem Direita" className={styles.imagem} />
      </div>
    </div>
  );
};

export default SobreMim;