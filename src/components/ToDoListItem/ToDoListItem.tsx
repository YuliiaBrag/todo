import type { ToDo } from '../../models/todo-item'
import './ToDoListItem.scss'
import {  toast } from 'react-toastify'
// import 'react-toastify/dist/ReactToastify.css'

export const ToDoListItem = (props: { toDoItem: ToDo, updateToDo: Function, deleteToDo: Function}) => {
    return (
        <div className="todo-list-item__wrapper">
            
            <span>{props.toDoItem.text}</span>
            <div className="todo-list-item__buttons">
                <button className='btn-trash' 
                    onClick={() => {
                        props.deleteToDo(props.toDoItem);
                        toast("Delete task!", { position: "bottom-right" });
                    }}
                ></button>
                <button 
                    className={props.toDoItem.isDone ? 'btn-check' : 'btn-uncheck'}
                    onClick={() => {
                        props.updateToDo(props.toDoItem)
                        toast("You change status of task!", { position: "bottom-right" });
                    }}
                ></button>

            </div>
        </div>
    )
}