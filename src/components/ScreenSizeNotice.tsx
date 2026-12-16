import React, { useEffect, useState } from 'react';

const MIN_WIDTH = 1024;

/**
 * Aviso para pantallas pequeñas: el juego está diseñado para computador.
 * Se muestra cuando la ventana mide menos de 1024 px de ancho y se puede cerrar.
 */
const ScreenSizeNotice: React.FC = () => {
  const [isSmall, setIsSmall] = useState(() => window.innerWidth < MIN_WIDTH);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const onResize = () => setIsSmall(window.innerWidth < MIN_WIDTH);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  if (!isSmall || dismissed) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-6">
      <div className="retro-border bg-black max-w-sm w-full p-6 space-y-4 text-center">
        <div className="text-lg font-bold uppercase">Pantalla muy pequeña</div>
        <p className="text-sm">
          TraceBack está diseñado para jugarse en computador. Para ver bien el Árbol de la Verdad
          y todos los paneles, usa una ventana de al menos {MIN_WIDTH} px de ancho o pantalla completa.
        </p>
        <button onClick={() => setDismissed(true)} className="btn-primary w-full">
          CONTINUAR DE TODOS MODOS
        </button>
      </div>
    </div>
  );
};

export default ScreenSizeNotice;
