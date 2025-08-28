import React from 'react';
import styles from './Contato.module.css';

const Contato = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.titulo}>Entre em Contato</h1>
      <div className={styles.infoSection}>
        <div className={styles.infoItem}>
          <h2 className={styles.subTitulo}>MANDA AGORA SUA DUVIDA👿</h2>
          <p className={styles.paragraph}>
            É obvio que eu não vou olhar nem responder, mas segue o roteriro
          </p>
        </div>
      </div>
      <div className={styles.formSection}>
        <form className={styles.form}>
          <input type="text" placeholder="Seu nome" className={styles.input} />
          <input type="email" placeholder="Seu email" className={styles.input} />
          <textarea placeholder="Sua mensagem" className={styles.textarea}></textarea>
          <button type="submit" className={styles.botao}>Enviar mensagem</button>
        </form>
      </div>
      <div className={styles.contatosAdicionais}>
        <div className={styles.contatoItem}>
          <h3 className={styles.contatoTitulo}>Email</h3>
          <p className={styles.contatoInfo}>constanbbzaodabocainchada@gmail.com</p>
        </div>
        <div className={styles.contatoItem}>
          <h3 className={styles.contatoTitulo}>Telefone</h3>
          <p className={styles.contatoInfo}>(11) 91234-5678</p>
        </div>
      </div>
    </div>
  );
};

export default Contato;