import type { JSX } from 'react';
import githubLogo from '../assets/github-mark.svg';
import styles from '../styles/Contacts.module.css';

export default function Contacts(): JSX.Element {
  return (
    <div className={styles.contacts}>
      <div className={styles.contact + ' ' + styles.github}>
        <img src={githubLogo} alt='GitHub' />
        <span> github.com/botondszilniczky</span>
      </div>
      <div className={styles.contact + ' ' + styles.email}>
        <span>&#9993;  szilniczky.botond@gmail.com</span>
      </div>
      <div className={styles.contact + ' ' + styles.phone}>
        <span>&#9990;  +36202294344</span>
      </div>
      <div className={styles.contact + ' ' + styles.address}>
        <span>&#x2302;  2366 Kakucs, Hold u. 2/2</span>
        </div>
    </div>
  )
}