
import useCalculator from "../../hooks/useCalculator";
import Display from "../display/Display";
import ButtonGrid from "../button-grid/ButtonGrid";
import CalcButton from "../calc-button/CalcButton";
import style from './Calculator.module.css';
import { BUTTONS } from "../buttons/Buttons.jsx";

export default function Calculator() {

    const { display, handleClick, handleDelete, 
        handleReset, handleResult } = useCalculator();

    return (
        <div className={style.container}>
            <Display value={display} />
            <section className={style.panel}>
                <ButtonGrid buttons={BUTTONS}
                    onClick={handleClick}
                    onDelete={handleDelete}
                />
                <section className={style.panel_two}>
                <CalcButton label="Reset" onClick={handleReset} />
                <CalcButton label="=" onClick={handleResult} />
                </section>
            </section>
        </div>
    )
}
