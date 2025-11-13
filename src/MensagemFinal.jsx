import React, { useState, useEffect } from 'react';

export default function MensagemFinal({ texto = '', visible = false, onClose, onRetry }) {
  const [mensagem, setMensagem] = useState(texto);

  useEffect(() => {
    setMensagem(texto);
  }, [texto]);


  if (!visible) return null;

  return (
    <>
      <div
        onClick={onClose}
        style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 999
        }}
        aria-hidden
      />
      <div
        role="dialog"
        aria-modal="true"
        style={{
          position: 'fixed',
          left: '50%', top: '50%',
          transform: 'translate(-50%, -50%)',
          background: '#252525ff',
          padding: 20,
          borderRadius: 8,
          boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
          zIndex: 1000,
          width: '90%',
          maxWidth: 420,
          textAlign: 'center'
        }}
      >
        <h3>Resultado</h3>
        <p>{mensagem}</p>

        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 12 }}>
          
          <button onClick={onRetry}>
            Tentar novamente
          </button>

          <button onClick={onClose}>
            Fechar
          </button>
        </div>
      </div>
    </>
  );
}
