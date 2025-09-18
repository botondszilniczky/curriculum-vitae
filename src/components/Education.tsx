import type { JSX } from 'react';
import styles from '../styles/Education.module.css';

interface EducationProps {
  university: string;
  faculty: string;
  specialization: string;
  startYear: number;
  endYear: number;
}

export default function Education(props: EducationProps): JSX.Element {
  return (
    <div className={styles.education}>
      <h2>{props.university}<br />{props.faculty}</h2>
      <p><strong>Specialization:</strong> {props.specialization}</p>
      <p>{props.startYear} - {props.endYear}</p>
    </div>
  );
};