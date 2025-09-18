import type { JSX } from 'react';
import styles from '../styles/WorkExperience.module.css';

interface WorkExperienceProps {
    company: string;
    position: string;
    startDate: string;
    endDate?: string;
    responsibilities: string[];
    technologies?: string[];
}

export default function WorkExperience(props: WorkExperienceProps): JSX.Element {
  return (
    <div className={styles['work-experience']}>
      <h2>{props.company}<br/>{props.position}</h2>
      <p>{props.startDate} - {props.endDate ? props.endDate : 'Present'}</p>
      <ul>
        {props.responsibilities.map((responsibility, index) => (
          <li key={index}>{responsibility}</li>
        ))}
      </ul>
      {props.technologies && props.technologies.length > 0 && (
        <p>
          <strong>Tech stacks: </strong>
          {props.technologies.map((tech, index) => (
            <span key={index}>{tech}{props.technologies && index < props.technologies.length - 1 ? ', ' : ''}</span>
          ))}
        </p>
      )}
    </div>
  )
}