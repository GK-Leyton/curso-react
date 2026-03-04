import styles from "./editNoteForm.module.css"
import {useState} from "react"
const EditNoteForm = ( { nota , onEditarNota , onCancelar } ) =>{

    const [tituloEditado , setTituloEditado] = useState();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(`http://localhost:3000/notas/${nota.id}`,{
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ title: tituloEditado })

            });

            if(!response.ok){
                throw new Error (`Error http: ${response.status}`);
            }

            const notaActualizada = await response.json();

            onEditarNota(notaActualizada);
            onCancelar();

        } catch (error) {
            console.error(error);
        }
    }

    return (
        <form onSubmit={handleSubmit} className={styles.editForm}>
            <input type="text" value={tituloEditado} 
            className={styles.editInput}
            onChange={ (event) =>{ setTituloEditado(event.target.value)}}/>
            <button type="button" onClick={onCancelar} className={styles.cancelButton}>Cancelar</button>
            <button type="submit" className={styles.saveButton}>Guardar</button>
        </form>
    );
}

export default EditNoteForm;