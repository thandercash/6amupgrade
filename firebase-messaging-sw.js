importScripts('https://www.gstatic.com/firebasejs/8.3.2/firebase-app.js');
importScripts('https://www.gstatic.com/firebasejs/8.3.2/firebase-messaging.js');

firebase.initializeApp({
    apiKey: "AIzaSyD7JLeVv1h2siFuqCccCnnNIDI7nFY8_AA",
    authDomain: "imart-users.firebaseapp.com",
    projectId: "imart-users",
    storageBucket: "imart-users.firebasestorage.app",
    messagingSenderId: "691940776296",
    appId: "1:691940776296:web:3e045cb2f21d6525b59edd",
    measurementId: "G-KDKYS4NK4M"
});

const messaging = firebase.messaging();
messaging.setBackgroundMessageHandler(function (payload) {
    return self.registration.showNotification(payload.data.title, {
        body: payload.data.body ? payload.data.body : '',
        icon: payload.data.icon ? payload.data.icon : ''
    });
});