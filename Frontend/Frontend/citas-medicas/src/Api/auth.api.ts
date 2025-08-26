import { crearCita } from "./citas.api."

const url = "http://localhost:4000/auth"
const urlRegistro = "http://localhost:4000/usuarios"


//Metdo para inicio de sesion

export async function Login(correo: string, contraseña: string) {
    try {
        const response = await fetch(`${url}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ correo, contraseña })
        })

        const data = await response.json()

        if (data.success && data.token) {
            localStorage.setItem('token', data.token)
            console.log(data)

        } else {
            throw new Error('Credenciales incorrectas')
        }
        return data



    } catch (error) {
        console.error("Error: ", error)
        throw new Error("Error de inicio de sesion")
    }
}

//Metodo para registrar un usuario


// export async function registro(nombre: string, correo: string, contraseña: string, rol: number) {
//     try {
//         const response = await fetch(`${urlRegistro}/addUsers`, {
//             method: 'POST',
//             headers: { 'Content-Type': 'application/json' },
//             body: JSON.stringify({ nombre, correo, contraseña, rol })
//         })

//         const registerResponse = await response.json()

//         if (response.ok) {
//             console.log('Usuario registrado', registerResponse)

//             // Logueo automático
//             await Login(correo, contraseña)
//             console.log('LOGIN AUTOMÁTICO EXITOSO')
//             window.location.href = "/layout"
//         } else {
//             throw new Error(registerResponse.message || 'Error en el registro')
//         }

//         return registerResponse

//     } catch (error) {
//         console.error(error)
//         throw new Error('Error en el registro')
//     }
// }

// Utilidades

interface usuarios {
    nombre: string,
    correo:string,
    contraseña:string,
    rol:number
}
function autGetHeaders(): HeadersInit {
    const token = localStorage.getItem('token')
    if (!token) {
        throw new Error('Debes iniciar sesión')
    }
    return {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      
    }
}

function headersSinToken(): HeadersInit {
    return {
        'Content-Type': 'application/json'
    }
}

async function errorResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.message || `Error ${response.status} en la petición`)
    }
    return await response.json()
}

// Servicio de usuarios
export const usuariosService = {
    async register(usuario: usuarios): Promise<usuarios> {
        const response = await fetch(`${urlRegistro}/addUsers`, {
            method: 'POST',
            headers: headersSinToken(),
            body: JSON.stringify(usuario)
        })
        return await errorResponse<usuarios>(response)
    }
}

// Función para crear usuario + login automático
export async function createUsuario(
    nombre: string,
    correo: string,
    contraseña: string,
    rol: number
): Promise<usuarios> {
    try {
        // 1️⃣ Crear el usuario
        const registerResponse = await usuariosService.register({ nombre, correo, contraseña, rol })
        console.log('Usuario registrado', registerResponse)

        // 2️⃣ Logueo automático
        await Login(correo, contraseña)
        console.log('LOGIN AUTOMÁTICO EXITOSO')

        // 3️⃣ Redirección
        window.location.href = "/layout"

        return registerResponse
    } catch (error) {
        console.error('Error en createUsuario:', error)
        throw error
    }
}
