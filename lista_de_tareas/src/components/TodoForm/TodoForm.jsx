import { useState } from "react";
import styles from "./todoForm.module.css"
import { Plus } from "lucide-react";

const TodoForm = ({ onAgregarNota }) => {

    const [textNote, setTextNote] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();
        //aca se debe enviar la nota a la bd

        if(textNote === ""){
            console.log("no se pueden agregar notas vacias");
            return
        }

        const newNote = {
            title: textNote,
            completed: false,
        }

        fetch("http://localhost:3000/notas", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newNote)
        })
            .then(response => response.json())
            .then(data => {
                onAgregarNota(data);
                setTextNote("");
            })
        console.log(textNote);

    }

    const handleChange = (e) => {
        setTextNote(e.target.value);
    }
    return (
        <div className={styles.formContainer}>
            <h2>Todo Form</h2>
            <form onSubmit={handleSubmit}>
                <input type="text" id="nota" name="nota" value={textNote} onChange={handleChange} />
                <button type="submit">
                    <Plus /> Crear Nota 
                    </button>
            </form>
        </div>
    )
}

export default TodoForm;