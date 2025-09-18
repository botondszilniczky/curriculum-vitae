import type { JSX } from 'react';
import styles from '../styles/Name.module.css';

export default function Name(): JSX.Element {
  return (
    <div className={styles.name}>
      <span>Botond <br />Szilniczky-Erőss</span>
    </div>
  )
}