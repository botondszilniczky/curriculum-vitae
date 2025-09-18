import type { JSX } from 'react';
import Name from './Name';
import Position from './Position';
import Profile from './Profile';
import Contacts from './Contacts';
import styles from '../styles/Ribbon.module.css';
import Photo from './Photo';

export default function Ribbon(): JSX.Element {
  return (
    <div className={styles.ribbon}>
      <Photo />
      <Name />
      <Position />
      <div className={styles.separator} />
      <Profile />
      <div className={styles.separator} />
      <Contacts />
    </div>
  )
}
