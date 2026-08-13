const firebaseConfig = {
    apiKey: "AIzaSyDr0JCETB0zjDqY5e-80jokxY2d0nhA68M",
    authDomain: "fire-chat-2712d.firebaseapp.com",
    databaseURL: "https://fire-chat-2712d-default-rtdb.firebaseio.com",
    projectId: "fire-chat-2712d",
    storageBucket: "fire-chat-2712d.firebasestorage.app",
    messagingSenderId: "1060243700029",
    appId: "1:1060243700029:web:1dcad2546a1a6a69466d54"
};

// Start Firebase
firebase.initializeApp(firebaseConfig);

// Get Realtime Database
const database = firebase.database();

// Reference to the public CampusCart chat
const messagesRef = database.ref("campusChat");