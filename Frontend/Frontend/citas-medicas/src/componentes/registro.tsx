import { Login } from "Api/auth.api";
import { createUsuario } from "Api/auth.api";

import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import '../styles/registro.css'

export function Registro() {
    const [nombre, setNombre] = useState('')
    const [correo, setCorreo] = useState('')
    const [contraseña, setContraseña] = useState('')
    const [rol, setRol] = useState('4')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    const handelSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        setLoading(true)
        setError('')
        
        try {
            const rolNumber = parseInt(rol)
            await createUsuario(nombre, correo, contraseña, rolNumber)
            const loginResponse = await Login(correo,contraseña)
            localStorage.setItem('token',loginResponse)
            setNombre('')
            setCorreo('')
            setContraseña('')
            setRol('4')
            navigate('/')
         
        } catch (error) {
            console.error(error)
            setError('Error al registrar el usuario. Inténtalo de nuevo.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="registro-container">
            <div className="registro-card">
                <div className="registro-header">
                    <h2>Welcome Book</h2>
                    <p>Create your account</p>
                </div>

                <form onSubmit={handelSubmit} className="registro-form">
                    {error && (
                        <div className="error-message">
                            <span>⚠️</span> {error}
                        </div>
                    )}

                    <div className="form-group">
                        <label htmlFor="nombre">Full Name</label>
                        <input 
                            type="text" 
                            value={nombre} 
                            required 
                            placeholder="Enter your full name" 
                            id="nombre" 
                            onChange={(event) => setNombre(event.target.value)} 
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="correo">Email Address</label>
                        <input 
                            type="email" 
                            id="correo" 
                            required 
                            placeholder="Enter your email" 
                            value={correo} 
                            onChange={(event) => setCorreo(event.target.value)} 
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="contraseña">Password</label>
                        <input 
                            type="password" 
                            id="contraseña" 
                            required 
                            placeholder="Create a password" 
                            value={contraseña} 
                            onChange={(event) => setContraseña(event.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="rol">Account Type</label>
                        <div className="rol-info">
                            <span>Patient Account (Default)</span>
                        </div>
                        <input 
                            type="number" 
                            value={rol} 
                            readOnly 
                            className="hidden-input"
                            onChange={(event) => setRol(event.target.value)} 
                        />
                    </div>

                    <button 
                        type="submit" 
                        className="submit-button"
                        disabled={loading}
                    >
                        {loading ? (
                            <span className="loading-spinner"></span>
                        ) : (
                            'Create Account'
                        )}
                    </button>
                </form>

                <div className="registro-footer">
                    <p>Already have an account? <Link to="/login">Sign in</Link></p>
                </div>
            </div>
        </div>
    )
}