import { useState } from 'react';
import './form.scss'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

export const Form = (props: {createNewToDo: Function }) => {
    const [text, setText] = useState<string>('')

    const formSubmit = () => {
        if (text) {
            props.createNewToDo(text)
            setText('')
        }
    }

    return (
        <div className="form-wrapper">
            <form action="#" onSubmit={formSubmit}>
                <label htmlFor="">
                    <input value={text} type="text" onChange={(e) => setText(e.target.value)}/>
                    <button onClick={() => toast("Add new task!", { position: "bottom-right" })}></button>

                    <ToastContainer />

                </label>
            </form>
        </div>
    )
}