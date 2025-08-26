//import logo from './logo.svg';
import logo from './logo.svg';
import './App.css';
import CompFuncional from './componentes/CompFuncionales/CompFunciones';
import EjemploProps from './componentes/EjemploProps/EjemploProps';
import EjemploEstado from './componentes/EjemploEstado/EjemploEstado';
import EjemploMap from './componentes/EjemploMap/EjemploMap';
import ListaEventosInteractiva from './componentes/EjmeploConKey/EjemploConKey';
import RenderizadoCondicional from './componentes/EjemploRenCondicional/renderizadoCondicional';
import FormSimple from './componentes/EjemplosFormularios/SoloUnCampo';
import FormVariosCampos from './componentes/EjemplosFormularios/VariosCampos';
import CicloVida from './componentes/CicloVida/CicloVida';
import Cronometro from './componentes/Cronometro/Cronometro';
import PostApi from './componentes/EjemploApi/EjemploApi';
import PersonajeFavorito from './componentes/pages/PersonajeFavorito';
import Agenda from './componentes/pages/Agenda';


function App() {
  
  //variables del contenido
  const nombre = "Jimmy";
  const profesion = "Ingeniero";
  const ciudad = "Alajuela";
  const imagen = logo;
  const mensaje = "Bienvenido a tu panel de admministracion";

  return (
    <>
    <EjemploProps titulo='San Ramón' descripcion='Informático'/>
    <div className='contenedor'>
      <img src={imagen} alt='Foto de perfil' className='imagen'/>      
    </div>   
    <br></br> 
    <br></br>
    <PersonajeFavorito></PersonajeFavorito>
    <br></br> 
    <br></br>
    <Agenda></Agenda>
    </>
  );
}

export default App;
