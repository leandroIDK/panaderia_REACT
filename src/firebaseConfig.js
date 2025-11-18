// src/firebaseConfig.js

// Importa las funciones que necesitas de los SDKs
import { initializeApp } from "firebase/app";
// ¡Importante! Añade la importación de getFirestore
import { getFirestore } from "firebase/firestore";

// TODO: Añade los SDKs para los productos de Firebase que quieras usar
// https://firebase.google.com/docs/web/setup#available-libraries

// La configuración de tu app web (esto es lo que copiaste de tu imagen)
const firebaseConfig = {
  apiKey: "AIzaSyBEsUKQe-7j3IobFK-oIQX82NmZSzR0ww", // Usa tu API Key completa
  authDomain: "appwebdeliciav01.firebaseapp.com",
  projectId: "appwebdeliciav01",
  storageBucket: "appwebdeliciav01.firebaseapp.com",
  messagingSenderId: "920369745233",
  appId: "1:920369745233:web:34b8de18f7d22b3d19d770",
  measurementId: "G-C8D53L44RS"
};

// Inicializa Firebase
const app = initializeApp(firebaseConfig);

// ¡Esta es la parte clave que añadimos!
// Inicializa Cloud Firestore y obtén una referencia al servicio
// Exportamos 'db' para que otros componentes (como App.js) puedan usarla.
export const db = getFirestore(app);