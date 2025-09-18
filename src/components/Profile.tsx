import type { JSX } from 'react';
import styles from '../styles/Profile.module.css';

export default function Profile(): JSX.Element {
	return (
		<div className={styles.profile}>
	  	<h1>Profile</h1>
	  	<p>Passionate Software Engineer with a lifelong interest 
	  	in the logic behind computer systems and game development. 
			My background in computer engineering combines creativity, 
			mechanics, and problem-solving. I am ambitious and persistent, 
			with strong attention to detail and a drive to overcome challenges. 
			I enjoy keeping up with the latest technological advancements 
			and find satisfaction in delivering efficient solutions. 
			I'm a dedicated team player, I believe collaboration makes every 
			project stronger and more enjoyable. My goal is to 
			continuously expand my experience and sharpen my programming skills.
			</p>
    </div>
  )
}
