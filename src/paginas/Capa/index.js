import styles from './Capa.module.css';

 function Capa() {
  return (
    <section className={styles.capaContainer}>
      <nav className={styles.navbar}>
      </nav>
      <div className={styles.content}>
        <div className={styles.texto}>
          <h1 className={styles.titulo}>Olá rapazes, bem vindos ao meu onlyfans</h1>
          <p className={styles.paragrafo}>
            Sejam bem vindos ao only do constanzinho, 
            todes podem ver, mas quem quiser ver os conteudinhos
            só olhar ai que ta de graça, bjo bjo. Aproveitem e compartilhem com os amigos,
            porque aqui tem espaço para todo mundo!
          </p>
        </div>
        <div className={styles.imagemContainer}>
          <div className={styles.imagemWrapper}>
            <img
              src="./assets/VulgoEu.jpg"
              alt="Imagem de perfil"
              className={styles.imagem}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Capa;