const API_URL = "http://localhost:4000/citas";

function getAuthHeaders (){
     const token = localStorage.getItem('token')
     if(!token){
        throw new Error('Debes iniciar Sesión')
     }
     return {
        'Conten-Type':'application/json',
        'Authorization':`Bearer ${token}`
     }
}


async function apliFetch<T>(edpoint: string, options:RequestInit ={}):Promise<T> {
      const response = await fetch(`${API_URL}/${edpoint}`,{
        ...options,
        headers:{
            ...getAuthHeaders(),
            ...(options.headers || null)
        }
      })

      if(!response.ok){
        const errorData = await response.json().catch(()=> ({}))
        throw new Error (errorData.message || 'Error en la petición')
      }

      return response.json()
}