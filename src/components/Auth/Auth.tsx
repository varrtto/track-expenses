import { Button } from '@base-ui/react/button';
import FormInput from '@components/FormInput';
import { useSupabase } from '@hooks/useSupabase';
import { useState } from 'react';

export default function Auth() {
  const { signUp, signIn } = useSupabase();
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);

    try {
      if (isSignUp) {
        const { error: signUpError } = await signUp(email, password);

        if (signUpError) throw signUpError;
        setMessage('¡Cuenta creada! Revisa tu email para confirmar tu cuenta.');
      } else {
        const { error: signInError } = await signIn(email, password);

        if (signInError) throw signInError;
      }
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Ocurrió un error desconocido');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>{isSignUp ? 'Crear Cuenta' : 'Iniciar Sesión'}</h2>
        <form onSubmit={handleAuth} className="form">
          <FormInput
            label="Email"
            type="email"
            placeholder="tu@email.com"
            value={email}
            onChange={setEmail}
            required
          />
          <FormInput
            label="Contraseña"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={setPassword}
            required
          />

          {error && <div className="error-message">{error}</div>}
          {message && <div className="success-message">{message}</div>}

          <Button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Cargando...' : isSignUp ? 'Crear Cuenta' : 'Iniciar Sesión'}
          </Button>

          <Button
            type="button"
            className="btn btn-link"
            onClick={() => {
              setIsSignUp(!isSignUp);
              setError(null);
              setMessage(null);
            }}
          >
            {isSignUp
              ? '¿Ya tienes cuenta? Inicia sesión'
              : '¿No tienes cuenta? Regístrate'}
          </Button>
        </form>
      </div>
    </div>
  );
}

