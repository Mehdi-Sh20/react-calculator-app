
import './CalcButton.css';

export default function CalcButton({ label, type, onClick }) {

    let className;

    if(label === "=") {
        className = "equal_btn";
    }
    else if(type === "operator") {
         className = "number_btn_operator";
    }
    else if(label === "DEL") {
        className = "number_btn_del";
    }
    else if(label === "Reset") {
        className = "reset_btn";
    }
    else {
        className = "number_btn";
    }

    return (
        <button className={className} 
            onClick={onClick}
            aria-label={label}
        >
            {label}
        </button>
    );
};
