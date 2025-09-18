import type { JSX } from 'react';
import WorkExperience from './WorkExperience';
import styles from '../styles/BodyContainer.module.css';
import Education from './Education';
import Skills from './Skills';


export default function BodyContainer(): JSX.Element {
  return (
    <div className={styles['body-container']}>
      <div className={styles['work-experience-container']}>
        <h1>Work Experience</h1>
        <WorkExperience
          company='Robert Bosch Kft.'
          position='Embedded Software Engineer'
          startDate='October 2022'
          responsibilities={[
            'Development of advanced driver-assistance systems (ADAS)',
            'Providing technical support to customers',
            'Coordinating a small team (3-5 people)'
          ]}
          technologies={['C++', 'Python', 'Git', 'Jira', 'Docker', 'Linux']}
        />
        <WorkExperience
          company='Webváltó Kft.'
          position='Junior Software Engineer'
          startDate='February 2022'
          endDate='October 2022'
          responsibilities={[
            'Development of Java Spring applications',
            'Worked with front-end and back-end web technologies'
          ]}
          technologies={['Java', 'JavaScript', 'TypeScript', 'HTML5', 'CSS', 'SQL', 'Git', 'Docker']}
        />
      </div>
      <div className={styles['education-container']}>
        <h1>Education</h1>
        <Education
          university='Pázmány Péter Catholic University'
          faculty='Faculty of Information Technology and Bionics'
          specialization='Computer Engineering BSc'
          startYear={2017}
          endYear={2022}
        />
      </div>
      <div className={styles['skills-container']}>
        <h1>Skills</h1>
        <Skills
          mainSkill='C++'
          programmingLanguages={['JavaScript', 'Typescript', 'React', 'HTML5', 'CSS', 'Python', 'SQL', 'Java']}
          technologies={['Git', 'Docker', 'Linux', 'Jira', 'Jenkins']}
          softskills={[
            ['Teamwork', 'Cooperation', 'Communication', 'Empathy'],
            ['Problem-solving','Analytical skills', 'Critical thinking', 'Attention to detail', 'Creativity'],
            ['Fast-learner', 'Adaptability', 'Time management', 'Work ethic', 'Reliability'],
            ['English: B2 (intermediate)']
          ]}
        />
      </div>
    </div>
  )
}