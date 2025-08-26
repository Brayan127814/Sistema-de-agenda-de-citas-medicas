import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Login } from "../Api/auth.api";
import { Link } from "react-router-dom";
import '../styles/login.css';

export default function LoginCard() {
    const [correo, setCorreo] = useState('');
    const [contraseña, setContraseña] = useState('');
    const [error, setError] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        try {
            const response = await Login(correo, contraseña);
            navigate('/layout');
        } catch (error) {
            console.error(error);
            setError(true);
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <div className="login-header">
                    <h2>Bienvenido a Clínica Médica</h2>
                    <p>Inicia sesión para acceder al sistema</p>
                </div>

                <form onSubmit={handleSubmit} className="login-form">
                    {error && (
                        <div className="login-error">
                            Credenciales incorrectas. Inténtalo de nuevo.
                        </div>
                    )}

                    <div className="form-group">
                        <label htmlFor="correo">Correo Electrónico</label>
                        <input
                            type="email"
                            id="correo"
                            required
                            value={correo}
                            onChange={(e) => setCorreo(e.target.value)}
                            placeholder="tu@email.com"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="contraseña">Contraseña</label>
                        <input
                            type="password"
                            id="contraseña"
                            required
                            value={contraseña}
                            onChange={(e) => setContraseña(e.target.value)}
                            placeholder="••••••••"
                        />
                    </div>

                    <button type="submit" className="login-button">
                        Iniciar Sesión
                    </button>
                </form>

                <div className="login-footer">
                <Link to='/registro'>Registrate</Link>
                </div>
            </div>
        </div>
    );
}