import styles from './Rodape.module.css';

 function Rodape() {
  return (
    <footer className={styles.rodapeContainer}>
      <div className={styles.content}>
        <p className={styles.description}>
          Desenvolvido por mim mesmo, vulgo constan kapa kapa - Todos os direitos reservados &copy; {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}

export default Rodape;