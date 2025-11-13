// Importar Firebase (versión compat, compatible con Service Worker)
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");

// Configuración de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyCuuLYv_2utnpjh8C0yxoRg9gHSaifM8DE",
  authDomain: "notificaciones-334f2.firebaseapp.com",
  projectId: "notificaciones-334f2",
  storageBucket: "notificaciones-334f2.firebasestorage.app",
  messagingSenderId: "1069627998132",
  appId: "1:1069627998132:web:e5af27186b92e93125bce1"
};

// Inicializar Firebase en el SW
firebase.initializeApp(firebaseConfig);

// Inicializar el servicio de mensajería
const messaging = firebase.messaging();

// Recibir mensajes en segundo plano
messaging.onBackgroundMessage((payload) => {
  console.log('📨 Mensaje recibido en segundo plano:', payload);

  const notificationTitle = payload.notification?.title || "Notificación";
  const notificationOptions = {
    body: payload.notification?.body || "",
    icon: "192.png"
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});

// Manejar clics en notificaciones
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(clients.openWindow('./'));
});
