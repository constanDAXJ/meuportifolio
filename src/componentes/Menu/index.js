import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Menu.module.css';

const Menu = () => {
  return (
    <nav className={styles.menuContainer}>
      <ul className={styles.menuList}>
        <li className={styles.menuItem}><Link to="/">Home</Link></li>
        <li className={styles.menuItem}><Link to="sobremim">Sobre</Link></li>
        <li className={styles.menuItem}><Link to="projetos">Projetos</Link></li>
        <li className={styles.menuItem}><Link to="contato">Contato</Link></li>
      </ul>
    </nav>
  );
};

export default Menu;