import React, { useEffect, useState } from 'react';
import { db } from './firebaseConfig'; // Importa tu instancia de Firestore

// --- CORRECCIÓN AQUÍ ---
// Importamos SÓLO 'doc' y 'getDoc', que es lo que necesitamos
import { doc, getDoc } from 'firebase/firestore'; 

import './App.css'; // Si tienes un archivo CSS para estilos

function App() {
  // --- Estados del componente ---
  const [clientes, setClientes] = useState([]); // Un array para guardar el/los cliente(s)
  const [loading, setLoading] = useState(true); // Para saber si está cargando
  const [error, setError] = useState(null);     // Para guardar un error si ocurre

  // --- useEffect se ejecuta 1 vez cuando el componente carga ---
  useEffect(() => {
    
    // Definimos la función asíncrona para obtener los datos
    const getClientes = async () => {
      
      try {
        console.log("Intentando obtener el documento...");

        // --- ESTE ES EL CÓDIGO CORRECTO ---
        // 1. Referencia DIRECTA al documento
        const docRef = doc(db, 'Clientes', 'Clientes_id_autentication');
        
        // 2. Obtenemos el snapshot (la "foto") del documento
        const docSnap = await getDoc(docRef);

        // 3. Verificamos si el documento realmente existe
        if (docSnap.exists()) {
          console.log("¡Documento encontrado!", docSnap.data());
          // Añadimos el cliente a nuestro estado (lo ponemos en un array)
          setClientes([{ id: docSnap.id, ...docSnap.data() }]);
        } else {
          // El documento no fue encontrado en Firebase
          console.log("¡No se encontró el documento!");
          setError("No se pudo encontrar el cliente especificado.");
        }

      } catch (err) {
        // Capturamos cualquier error (de permisos, de red, etc.)
        console.error("Error al obtener el documento:", err);
        setError("Error al cargar los datos de los clientes.");
      } finally {
        // Se ejecuta siempre (al éxito o al error) para dejar de cargar
        setLoading(false);
      }
    };

    getClientes(); // Ejecutamos la función que acabamos de definir
    
  }, []); // El array vacío [] significa que esto se ejecuta solo 1 vez

  
  // --- RENDERIZADO (lo que se ve en la página) ---

  // 1. Mostrar "Cargando..." mientras esperamos la respuesta de Firebase
  if (loading) {
    return <div>Cargando datos de la panadería Delicia...</div>;
  }

  // 2. Mostrar el error si algo falló
  if (error) {
    return <div>Error: {error} (Revisa la consola con F12 para más detalles)</div>;
  }

  // 3. Mostrar los datos si todo salió bien
  return (
    <div className="App">
      <h1>Clientes de la Panadería "Delicia"</h1>
      
      {clientes.length > 0 ? (
        // Si hay clientes en nuestro estado, los mostramos
        <ul>
          {clientes.map(cliente => (
            <li key={cliente.id} style={{ listStyle: 'none', border: '1px solid #ccc', padding: '10px', margin: '10px', borderRadius: '8px' }}>
              <h2>{cliente.Nombre} {cliente.Apellido}</h2>
              <p><strong>Email:</strong> {cliente.email}</p>
              <p><strong>Teléfono:</strong> {cliente.telefono}</p>
              <p><strong>Dirección:</strong> {cliente.Dirección.calle}, {cliente.Dirección.ciudad}</p>
              <p><strong>Rol:</strong> {cliente.rol}</p>
              
              {/* Convertimos las fechas de Firebase (Timestamps) a fechas legibles */}
              <p><strong>Fecha de Registro:</strong> {cliente.fecharegistro ? new Date(cliente.fecharegistro.seconds * 1000).toLocaleString() : 'No registrada'}</p>
              <p><strong>Última Sesión:</strong> {cliente.ultimaSesion ? new Date(cliente.ultimaSesion.seconds * 1000).toLocaleString() : 'No registrada'}</p>
            </li>
          ))}
        </ul>
        
      ) : (
        // Esto se mostraría si `docSnap.exists()` fuera falso
        <p>No se encontraron clientes.</p>
      )}
    </div>
  );
}

export default App;