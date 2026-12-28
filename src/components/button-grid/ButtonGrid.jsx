
import style from './ButtonGrid.module.css';
import CalcButton from "../calc-button/CalcButton";

export default function ButtonGrid({ buttons, onClick, onDelete }) {

    return (

        <section className={style.numbers}>
            {buttons.map((btn, i) => (
                <CalcButton key={i}
                    label={btn.label}
                    type={btn.type}
                    onClick={() =>
                        btn.label === "DEL"
                        ? onDelete()
                        : onClick(btn.label)
                    }
                />
            ))}
        </section>
    )
};
