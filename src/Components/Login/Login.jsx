import React,{useContext, useState} from 'react'
import './Login.css';
import Logo from "../../assets/olx-logo.png";
import {useNavigate} from 'react-router-dom';
import { FirebaseContext } from '../../shared/FirebaseContext';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../firebase/config';

const Login = () => {

       const [email, setEmail] = useState("");
       const [password, setPassword] = useState("");
       const { db } = useContext(FirebaseContext);
        const navigate=useNavigate();
        const [emailError, setEmailError] = useState("");
        const [passwordError, setPasswordError] = useState("");
        const [loading, setLoading] = useState("");


        const validateEmail = (email)=> {
          const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          return re.test(String(email).toLowerCase());
        };

        const handleEmailChange = (e)=>{
          const value = e.target.value;
          setEmail(value);
          if(!validateEmail(value)){
            setEmailError("Please Enter a valid Email");
          }else{
            setEmailError("");
          }
          };


        const handlePasswordChange = (e) => {
        const value = e.target.value;
        setPassword(value);

        if (value.length < 6) {
          setPasswordError("Password should be at least 6 characters");
        } else if (!/[A-Z]/.test(value)) {
          setPasswordError("Password must include at least one uppercase letter");
        } else if (!/[0-9]/.test(value)) {
          setPasswordError("Password must include at least one number");
        } else {
          setPasswordError("");
        }
      };

      const handleLogin = async(e)=>{
        e.preventDefault();

        setEmailError("");
        setPasswordError("");

        let isValid=true;

        if(!validateEmail(email)){
          setEmailError("Please enter a valid email");
          isValid = false;
        }

        if (password.length < 6) {
          setPasswordError("Password should be at least 6 characters");
          isValid = false;
        } else if (!/[A-Z]/.test(password)) {
          setPasswordError("Password must include at least one uppercase letter");
          isValid = false;
        } else if (!/[0-9]/.test(password)) {
          setPasswordError("Password must include at least one number");
          isValid = false;
        } 

         if (!isValid) return;

         try{

          setLoading(true);

          const userCredentials= await signInWithEmailAndPassword(
            auth,
            email,
            password
          );

          alert("You have successfully Logged In");

          console.log("User logged in:", userCredentials.user);
          navigate('/');

         }catch (error) {

      alert(error.message);
      console.error("Error logging in:", error.message);

    } finally {

      setLoading(false);

    }     
      };     

  return (
    <div>
      <div className="loginParentDiv">
        <img src={Logo} width="200px" height="200px" alt="Logo" />

        <form onSubmit={handleLogin} noValidate>

            <label htmlFor="email">Email</label>
            <br />
            <input type="text" className="input"
            id="email" name="email" value={email}
            onChange={handleEmailChange}/>

            {emailError && <p className="error">{emailError}</p>}
             <br />

             <label htmlFor="password">Password</label>
             <br />

             <input className="input"
             type="password"
             id="password"
             name="password"
             value={password}
             onChange={handlePasswordChange}
             />
            
            {passwordError && <p className="error">{passwordError}</p>}

            <br />
            <br />

            <button type="submit" disabled={loading}>
            Login
          </button>

          {loading && <p className="loading">Logging in, please wait...</p>}{" "}
          {/* Loader message */}

        </form>


        <a href="/signup">Signup</a>
      </div>      
    </div>
  )
}

export default Login;
