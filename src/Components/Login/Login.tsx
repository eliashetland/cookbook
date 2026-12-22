import { ArrowLeft, ChefHat, Eye, EyeOff, Lock, User } from "lucide-react";
import { useState, useEffect } from "react";
import styles from "./Login.module.css";
import { API } from "../../API/API";
import { Link, useNavigate } from "react-router-dom";

import useSignIn from 'react-auth-kit/hooks/useSignIn';


export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const signIn = useSignIn();
  

  useEffect(() => {
    setError("");
  }, [username, password]);

  const handleLogin = async (e: any) => {
    setError("");
    e.preventDefault();

    if (!username) return setError("Du må ha brukernavn");
    if (!password) return setError("Du må ha passord");

    const res = await API.post("api/entry/login", { username, password });
    try {
    
      if (!res) return setError("Det oppsto en feil, prøv igjen senere");
      if (!res.data.isOk) return setError("Feil brukernavn eller passord");
      if (!res.data.token) return setError("Feil brukernavn eller passord");
      localStorage.setItem("token", res.data.token);
      
      signIn({
        auth: {
          token: res.data.token
        },
        userState: {name: username}
      });

      navigate("/");


    }catch (error) {
      setError("Det oppstod en feil, prøv igjen senere");
    } 


  };

  return (
    <>
      <div className={styles.loginContainer}>
        <div className={styles.loginDiv}>
          <div className={styles.intro}>
            <div className={styles.badge}>
              <ChefHat size={32} />
            </div>
            <h1 className={styles.loginHeader}>Elias Kokebok</h1>
            <p>Logg inn for å legge til oppskrifter</p>
          </div>
          <form className={styles.loginForm}>
            <label className={styles.loginLabel} htmlFor="brukernavn">
              Brukernavn
            </label>
            <div className={styles.field}>
              <User size={18} />
              <input
                id="brukernavn"
                autoFocus
                type="text"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
            <label className={styles.loginLabel} htmlFor="passord">
              Passord
            </label>
            <div className={styles.field}>
              <Lock size={18} />
              <input
                id="passord"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Skjul passord" : "Vis passord"}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            <input
              type="submit"
              className={styles.submitBtn}
              data-testid="submit-test"
              value="Logg inn"
              onClick={handleLogin}
            />
          </form>
          {error && <div className={styles.error}>{error}</div>}
          <Link className={styles.back} to="/">
            <ArrowLeft size={16} /> Til oppskriftene
          </Link>


        </div>
      </div>
    </>
  );
}

