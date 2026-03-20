import { RouterProvider } from 'react-router-dom';
import { router } from './app/router';
import { useEffect } from 'react';
import { initAuthListener } from './store/authStore';

export default function App() {
  useEffect(() => {
    // Escucha cambios de Auth tan pronto app inicializa
    const unsubscribe = initAuthListener();
    return () => unsubscribe();
  }, []);

  return <RouterProvider router={router} />;
}
