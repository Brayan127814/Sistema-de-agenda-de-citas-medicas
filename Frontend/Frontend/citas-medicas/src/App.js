import logo from './logo.svg';
import './App.css';
// import LoginCard from './componentes/login.tsx';
// import { Layout } from 'componentes/layout.tsx';
import React from 'react';
// Importa los componentes con sus nombres correctos en inglés
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Inicio } from 'componentes/inicio';
import { Contacto } from 'componentes/contacto';
import { CreateCita } from 'componentes/createCita';

import { Layout } from 'componentes/layout';
import LoginCard from 'componentes/login';
import { Citas } from 'componentes/citas';
import { Registro } from 'componentes/registro';



function App() {
    return (
        <Router>

            <Routes>
                <Route path='/' element={<LoginCard></LoginCard>}></Route>
                <Route path='registro'element={<Registro></Registro>}></Route>
                <Route path='layout' element={<Layout></Layout>}></Route>
                <Route path='crear-citas' element={<CreateCita></CreateCita>}></Route>
                <Route path='citas' element={<Citas></Citas>}></Route>

            </Routes>
        </Router>
    );
}

export default App;
