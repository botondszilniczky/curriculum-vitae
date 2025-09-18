import type { JSX } from 'react';
import profilePhoto from '../assets/profile_photo.jpeg';
import styles from '../styles/Photo.module.css';

export default function Photo(): JSX.Element {
  return (
    <div className={styles.photo}>
      <img src={profilePhoto} alt="Profile Photo" />
    </div>
  )
}
