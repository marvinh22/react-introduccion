import { CompleteIcon } from '../TodoIcon/CompleteIcon'
import { DeleteIcon } from '../TodoIcon/DeleteIcon'
import './TodoItem.css'
import { FaCheckCircle } from "react-icons/fa";
import { FaTimes } from "react-icons/fa";

function TodoItem({ text, completed, onComplete, onDelete }) {
    return (
        <li className="TodoItem">
            <CompleteIcon completed={completed} onComplete={onComplete} />
            {/* <span
                className={`Icon Icon-check ${completed && "Icon-check--active "}`}
                onClick={onComplete}
            >
                <FaCheckCircle />
            </span> */}

            <p className={`TodoItem-p ${completed && "TodoItem-p--complete"}`}>{text}</p>

            {/*<span
                className="Icon Icon-delete icon-delete-active"
                onClick={onDelete}
            >
                <FaTimes />
            </span>*/}
            <DeleteIcon onDelete={onDelete} />
        </li >
    )
}

export { TodoItem }