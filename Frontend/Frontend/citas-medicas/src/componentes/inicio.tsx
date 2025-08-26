import { Link } from "react-router-dom"

export const Inicio= ()=>{
    return (
        <div>
            <h1 >Hola este el inicio</h1>
            <nav> 
                <Link to={'contacto'}>contacte con nosotros</Link>
                <Link to={'crear-cita'}>Agenda tu cita</Link>
                
            </nav>
        </div>
    )
}