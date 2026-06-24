import React, { useState } from 'react';
import { preguntasRecuperatorio } from './data/preguntas';
import PreguntaCard from './components/PreguntaCard';

export default function App() {
  const [respuestas, setRespuestas] = useState({
   1: "Lo que más me gustó de la materia fue la oportunidad de aplicar la teoría directamente en proyectos prácticos, viendo cómo las líneas de código se transformaban en una interfaz web funcional y real.",
    2: "Considero que el tema más importante fue la arquitectura de componentes y el manejo del estado global, ya que cambian por completo la lógica de cómo estructurar un software escalable y eficiente.",
    3: "La práctica que más recuerdo es el desarrollo del primer proyecto interactivo, porque requería integrar rutas y formularios. Nos costó al principio, pero ver el sistema corriendo de forma fluida fue muy satisfactorio.",
    4:"El tema de javascript.",
    5: "Lo que más me llamó la atención fue el enorme ecosistema que rodea a las tecnologías modernas de desarrollo y cómo herramientas tan potentes agilizan el proceso de creación de software en la actualidad.",
    6: "Adquirí la habilidad de modularizar interfaces mediante componentes reutilizables, aprendí a gestionar estados lógicos complejos en el cliente y desarrollé la competencia de desplegar aplicaciones web en servidores en la nube.",
    7: {
      descripcion: "Como Ingeniera de Sistemas graduada de la UATF, me visualizo liderando equipos de desarrollo de software, diseñando arquitecturas web robustas para empresas tecnológicas y aportando soluciones innovadoras y de alto impacto en el mercado."
    },
    8: "Podré utilizar todo este conocimiento para integrarme rápidamente en la industria laboral como desarrolladora, creando aplicaciones eficientes y adaptándome con facilidad a los estándares exigidos por las empresas modernas.",
    9: "Evolución. Elegí esta palabra porque la materia nos obligó a cambiar nuestra forma tradicional de programar hacia un paradigma moderno, impulsando nuestro crecimiento técnico y profesional a lo largo del semestre.",
    10: "Mi recomendación es que practiquen constantemente por su cuenta y no se queden solo con lo visto en clase; la clave para dominar estas tecnologías está en la constancia, en romper el código y en aprender a depurar los errores."
  });

  const handleInputChange = (id, campo, valor) => {
    setRespuestas(prev => {
      if (campo) {
        // Para la pregunta 7 (imagen + descripción)
        return { ...prev, [id]: { ...prev[id], [campo]: valor } };
      }
      // Para las preguntas normales de texto
      return { ...prev, [id]: valor };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Respuestas listas para guardar o enviar:", respuestas);
    alert("¡Respuestas guardadas localmente en consola!");
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1>UATF - Ingeniería de Sistemas</h1>
        <h2>Práctica N - Recuperatorio (SIS-313)</h2>
        <p>Estudiante: [Tu Nombre y Apellido]</p>
      </header>

      <form onSubmit={handleSubmit} style={styles.form}>
        {preguntasRecuperatorio.map((preg) => (
          <PreguntaCard 
            key={preg.id}
            pregunta={preg}
            valor={respuestas[preg.id]}
            onChange={handleInputChange}
          />
        ))}
        
        <button type="submit" style={styles.submitBtn}>
          Finalizar y Guardar Práctica
        </button>
      </form>
    </div>
  );
}

const styles = {
  container: { maxWidth: '800px', margin: '0 auto', padding: '20px', backgroundColor: '#f5f7fa', minHeight: '100vh' },
  header: { textAlign: 'center', marginBottom: '30px', borderBottom: '2px solid #0056b3', paddingBottom: '15px' },
  form: { display: 'flex', flexDirection: 'column' },
  submitBtn: { padding: '15px', backgroundColor: '#0056b3', color: 'white', border: 'none', borderRadius: '5px', fontSize: '18px', cursor: 'pointer', fontWeight: 'bold', transition: 'background 0.2s' }
};
