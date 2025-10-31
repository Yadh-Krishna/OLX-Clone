import React, { Fragment, useContext, useState, useReducer } from 'react'
import './Create.css';
import Header from '../Header/Header';
import { AuthContext } from "../../shared/FirebaseContext";
import axios from "axios"; 
import { useNavigate } from "react-router-dom";
import { db } from "../../firebase/config";
import { addDoc, collection } from 'firebase/firestore';

const Create = () => {

  // function reducer(state,action){
  //     switch(action.type){
  //       case 'change':{
  //         return state;
  //       }
  //     }
  // }

    const { user } = useContext(AuthContext);
    const [name,setName]=useState("");

    // const [userName,dispatch]= useReducer(reducer,{userName:""});

    const [category, setCategory] = useState("");
    const [price, setPrice] = useState("");
    const [image, setImage] = useState(null);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();


    const handleSubmit= async()=>{
        setLoading(true);
        try{
            if(!image){
                alert("Please Select an Image to upload")
                setLoading(false);
                return;
            }

            //Upload Image to Cloudinary
            const formData= new FormData();
            formData.append("file",image);
            formData.append("upload_preset","ml_default");
            formData.append("cloud_name", "dxhxcgmyz"); // Replaced with Cloudinary cloud name
            
            const response= await axios.post(
                `https://api.cloudinary.com/v1_1/dxhxcgmyz/image/upload`,
                formData
            )
            //Cloudinary returns an uploaded image URL.

            const imageUrl = response.data.secure_url; // Get Cloudinary image URL, Extracts the uploaded image URL.
            console.log("Image uploaded successfully:", imageUrl);

            await addDoc(collection(db,"products"),{
                name,
                category,
                price,
                imageUrl,
                userId: user.uid,
                createdAt: new Date(),
            });

            alert("Product added successfully");

            navigate("/");

        }catch(error){
             console.error("Error uploading image and saving product:", error);
        }finally {
            setLoading(false);
        }
    }

    if (!user) {
    return (
      <div className="auth-container">
        <h2 className="auth-message">
          You must be signed in to add a product.
        </h2>
        <a href="/login" className="auth-link">
          Login Page
        </a>
      </div>
    );
  }

  return (   
        <Fragment>
            <Header/>
                <div className="centerDiv">
                    <label htmlFor="name">Name</label>
                    <br />
                    <input className="input"
                    type="text" 
                    id="name"
                    value={name}
                    name="name"
                    onChange={()=>setName(e.target.value)}/>

                    <br />
                    <label htmlFor="category">Category</label>
                    <br />
                    <input className="input"
                    type="text" 
                    id="category"
                    value={category}
                    name="category"
                    onChange={(e)=> setCategory(e.target.value)}/>

                    <br />
                    <label htmlFor="price">Price</label>
                    <br />
                    <input className="input"
                    type="number" 
                    id="price"
                    value={price}
                    name="price"
                    onChange={(e)=> setPrice(e.target.value)}/>

                    <br />

                    <br />
                        {image && (
                        <img
                            alt="Preview"
                            width="200px"
                            height="200px"
                            src={URL.createObjectURL(image)}
                        />
                        )}

                        <br />
                        <input type="file" onChange={(e) => setImage(e.target.files[0])} />
                        <br />

                        <button onClick={handleSubmit} className="uploadBtn" disabled={loading}>
                        {loading ? "Uploading..." : "Upload and Submit"}
                        </button>
                </div>
        </Fragment>
  )
}

export default Create
