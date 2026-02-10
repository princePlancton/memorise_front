import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';
import { provideAuth, getAuth } from '@angular/fire/auth';



const firebaseConfig = {
  apiKey: "AIzaSyCmXk_xWCqti3vaU5xiwaI2Dw1qpYZTWXw",
  authDomain: "memorise-cef71.firebaseapp.com",
  projectId: "memorise-cef71",
  storageBucket: "memorise-cef71.firebasestorage.app",
  messagingSenderId: "990825338497",
  appId: "1:990825338497:web:0730082ca4025a2bd21f80",
  measurementId: "G-HSZLWY23SH"
};
export const appConfig: ApplicationConfig = {

  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes), 
    provideClientHydration(withEventReplay()), provideHttpClient(),
    provideFirebaseApp(() => initializeApp(firebaseConfig)),
    provideAuth(() => getAuth()),
    provideFirestore(() => getFirestore()),
  ],
};
