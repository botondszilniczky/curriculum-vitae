import BodyContainer from '../components/BodyContainer'
import Ribbon from '../components/Ribbon'
import styles from '../styles/App.module.css'

function App() {
  

  return (
    <div className={styles.container}>
      <Ribbon />
      <BodyContainer />
    </div>
  )
}

export default App
