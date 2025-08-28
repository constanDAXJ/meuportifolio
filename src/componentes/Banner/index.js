import styles from './Banner.module.css';

 function Banner() {
  return (
    <section className={styles.bannerContainer}>
      <div className={styles.contentWrapper}>
        <h1 className={styles.title}>Bem-vindo ao Meu Portfólio</h1>
        <p className={styles.subtitle}>
          Descubra meus projetos, habilidades e experiência profissional.
        </p>
        <div className={styles.buttonsContainer}>
          <a href="projetos" className={styles.primaryButton}>Ver Projetos</a>
          <a href="sobremim" className={styles.secondaryButton}>Sobre Mim</a>
        </div>
      </div>
      <div className={styles.imageWrapper}>
        <img
          src="./assets/BannerAura.jpeg"
          alt="Ilustração de tecnologia"
          className={styles.bannerImage}
        />
      </div>
    </section>
  );
}

export default Banner;