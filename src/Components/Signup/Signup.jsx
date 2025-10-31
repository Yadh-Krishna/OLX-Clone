import React,{useContext, useState} from 'react'
import './Signup.css';
import Logo from "../../assets/olx-logo.png";
import { FirebaseContext } from '../../shared/FirebaseContext';
import { useNavigate } from 'react-router-dom';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { auth } from '../../firebase/config';
import { addDoc, collection } from 'firebase/firestore';
const Signup = () => {

const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false); 
  const [usernameError, setUsernameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const {db}= useContext(FirebaseContext);
  const navigate= useNavigate();

    const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  };

  const handleUsernameChange = (e) => {
    const value = e.target.value;
    setUsername(value);
    if (!value.trim()) {
      setUsernameError("Please Enter a Username");
    } else {
      setUsernameError("");
    }
  };

      const handleEmailChange = (e)=>{
    const value = e.target.value;
    setEmail(value);
    if(!validateEmail(value)){
      setEmailError('Please enter a valid Email');
    }else{
      setEmailError('');
    }
  };


         const handlePhoneChange = (e) => {
            const value = e.target.value;
            setPhone(value);
            if (value.length !== 10 || isNaN(value)) {
            setPhoneError('Please enter a valid 10-digit phone number');
            } else {
            setPhoneError('');
            }
        };


          const handlePasswordChange = (e) => {
            const value = e.target.value;
            setPassword(value);            

             if (password.length < 6) {
          setPasswordError("Password should be at least 6 characters");
        } else if (!/[A-Z]/.test(password)) {
          setPasswordError("Password must include at least one uppercase letter");
        } else if (!/[0-9]/.test(password)) {
          setPasswordError("Password must include at least one number");
        } else {
          setPasswordError("");
        }
        };

        const handleSubmit = async(e)=>{
            e.preventDefault();
            let isValid = true;

            setUsernameError("");
            setEmailError("");
            setPhoneError("");
            setPasswordError("");

            
            if (!username.trim()) {
            setUsernameError("Please Enter a Username");
            isValid = false;
            }

             if (!validateEmail(email)) {
                setEmailError("Please Enter a valid Email");
                isValid = false;
                }

             if (phone.length !== 10 || isNaN(phone)) {
                setPhoneError("Please Enter a valid 10 digit Phone number");
                isValid = false;
            }

            if (password.length < 6) {
            setPasswordError("Password should be atleast 6 characters");
            isValid = false;
            }  else if (!/[A-Z]/.test(password)) {
            setPasswordError("Password must include at least one uppercase letter");
            isValid = false;
            } else if (!/[0-9]/.test(password)) {
            setPasswordError("Password must include at least one number");
            isValid = false;
            } 


             if (!isValid) return;

             try{

                setLoading(true);
                const userCredential= await createUserWithEmailAndPassword(
                    auth,
                    email,
                    password
                )

                const user = userCredential.user;
                console.log("User Signed Up: ", user);

                await updateProfile(user,{displayName:username});
                console.log("user profile updated with display name", username)

                await addDoc(collection(db,"users"),{
                    uid:user.uid,
                    username,
                    email,
                    phone
                })

                console.log("user data added to firestore");

                navigate("/login");

             }catch(error){
                    if (error.code === "auth/email - alredy - in - use") {
                        setEmailError("The email is already in use. Please try a diffrent email");
             }else{
                console.log("error signing up", error.message);
             }
            }finally{
                setLoading(false);
             }
        };



  return (
    <div>
      
        <div className="signupParentDiv">
            <img src={Logo} width="200px" height="200px" alt="Logo" />
            <form action="" onSubmit={handleSubmit} noValidate>

                <label htmlFor="username">Username</label>
                <br /><br />
                <input type="text"
                className="input"
                value={username}
                onChange={handleUsernameChange}
                id="username"
                name="name" />
                {usernameError && <p className="error">{usernameError}</p>}
                 <br />


                <label htmlFor="email">Email</label>
                <br />
                <input type="text"
                className="input"
                value={email}
                onChange={handleEmailChange}
                id="email"
                name="email" />
                {emailError && <p className="error">{emailError}</p>}
                 <br />

                 <label htmlFor="phone">Phone</label>
                    <br />
                    <input
                        className="input"
                        type="text"
                        value={phone}
                        onChange={handlePhoneChange}
                        id="phone"
                        name="phone"
                    />
                    {phoneError && <p className="error">{phoneError}</p>}
                    <br/>


                    <label htmlFor="password">Password</label>
                    <br />
                    <input
                        className="input"
                        type="password"
                        value={password}
                        onChange={handlePasswordChange}
                        id="password"
                        name="password"
                    />
                    {passwordError && <p className="error">{passwordError}</p>}
                    <br />
                    <br />

                    <button type="submit" disabled={loading}>Sign Up</button>
                    {loading && <p className="loading">Sign Up, Please wait...</p>}
                
            </form>
            <br />

             <p>If you already have an account, please <a href="/login"><strong>Login</strong></a></p>
        </div>
    </div>
  )
}

export default Signup
