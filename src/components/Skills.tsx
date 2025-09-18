import type { JSX } from 'react';
import styles from '../styles/Skills.module.css';

interface SkillsProps {
  mainSkill: string;
  programmingLanguages: string[];
  technologies: string[];
  softskills: string[][];
}

export default function Skills(props: SkillsProps): JSX.Element {
  return (
    <div className={styles.skills}>
      <p><strong>Main Programming Language: </strong>{props.mainSkill}</p>
      <p><strong>Programming Languages & Technologies:</strong></p>
      <ul>
        <li>
          {props.programmingLanguages.join(', ')}
        </li>
        <li>
          {props.technologies.join(', ')}
        </li>
      </ul>
      <p><strong>Soft Skills:</strong></p>
      <ul>
        {props.softskills.map((skillGroup, index) => (
          <li key={index}>
            {skillGroup.join(', ')}
          </li>
        ))}
      </ul>
    </div>
  );
}