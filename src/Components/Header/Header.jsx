import React,{useContext } from 'react';
import './Header.css';
import OlxLogo from "../../assets/OlxLogo";
import Search from "../../assets/Search";
import Arrow from "../../assets/Arrow";
import {useNavigate } from "react-router-dom"; 
import  SellButton from "../../assets/SellButton";
import  SellButtonPlus from "../../assets/SellButtonPlus";
import { AuthContext } from '../../shared/FirebaseContext';
import { signOut } from 'firebase/auth';
import {auth} from '../../firebase/config'
const Header = () => {
    const {user}= useContext(AuthContext);
    const navigate=useNavigate();

    const handleLogout = async()=>{
        try{
            await signOut(auth);
            console.log("User signed out");
            navigate("/login");
        }catch(error){
            console.error("Error signing out", error.message);
        }
    };

     const handleSell = ()=>{
      if(user){
          navigate('/create');
      }else{
          navigate('/login');
      }
    }



  return (
    <div className="headerParentDiv">
      <div className="headerChildDiv">

        <div className="brandName">
            <OlxLogo/>   
            </div>
        
        <div className="placeSearch">
            <Search/>
            <input type="text" placeholder="Search City or Location"/>
            <Arrow/>
        </div>

        <div className="productSearch">
            <div className="input">
                <input type="text" placeholder="Find Cars, Mobiles and More..." />
            </div>
            <div className="searchAction">
              <Search color="#ffffff" />
            </div>
        </div>

        <select className="language-select">
            <option>English</option>
            <option>हिंदी</option>
            <option>മലയാളം</option>
          </select>

          <div className="loginPage text-center">
              {user ? (
              <div className="user-info">
                <h7 className="user-email">{user.displayName}</h7>
              </div>
            ) : (
              <button className="btn btn-dark" onClick={() => navigate("/login")}>
                Login Page
              </button>
            )}
          </div>

            {user && (
            <button className="btn btn-dark" onClick={handleLogout}>
              Logout
            </button>
          )}

           <div className="sellMenu" onClick={handleSell} >
            <SellButton/>
            <div className="sellMenuContent">
                <SellButtonPlus/>
                <span>SELL</span>
            </div>
           </div>
      </div>
    </div>
  );
};

export default Header
