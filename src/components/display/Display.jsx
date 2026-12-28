
import style from './Display.module.css';

export default function Display({ value }) {

  return (    
    <div className={style.expression}>
      <span>{value}</span>
    </div>
  )
}
