export const permisosTotal = (rol: string): boolean => {
   return rol ==='Admin' || rol === 'Doctor'
}