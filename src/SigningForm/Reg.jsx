// Reg.jsx
import React from "react";
import "./Register.css";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { getFirestore, collection, addDoc, query, where, getDocs } from "firebase/firestore";
import { app } from "./firebase";

// Initialize Firebase services
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
const db = getFirestore(app);

// Validation schema
const schema = yup.object().shape({
  name: yup.string().required("Name is mandatory"),
  email: yup.string().email("Please enter a valid Email").required("Enter the Email"),
  password: yup.string().required("Please enter a Password").min(4, "Minimum 4 chars required").max(15, "Enter up to 15 chars only"),
});

const Reg = () => {
  const { register, handleSubmit, formState: { errors, isValid }, reset } = useForm({
    resolver: yupResolver(schema),
    mode: "onChange",
  });

 
  const onSubmit = async (data) => {
    try {
     
      const q = query(collection(db, "users"), where("email", "==", data.email));
      const querySnapshot = await getDocs(q);

      if (!querySnapshot.empty) {
        alert("Email already registered!");
        return;
      }

      const docRef = await addDoc(collection(db, "users"), {
        name: data.name,
        email: data.email,
        password: data.password,
      });

      alert("Registration successful!");
      reset();
      console.log("User added with ID:", docRef.id);
    } catch (error) {
      console.error("Firestore error:", error);
      alert("Failed to register. Check console.");
    }
  };

 
  const handleGoogleSignIn = async () => {
    try {
        //is for continue with google 
     // signInWithPopup --> Is a Firebase Authentication function
      const result = await signInWithPopup(auth, provider);// await is used for waiting long time to get the data from firebase,it have to fetch the data from firebase  
      const user = result.user;
      alert(`Welcome ${user.displayName || user.email}`);

      const q = query(collection(db, "users"), where("email", "==", user.email));
      const querySnapshot = await getDocs(q);

      if (querySnapshot.empty) 
        {
        await addDoc(collection(db, "users"), {
          name: user.displayName || "No Name",
          email: user.email,
          password: "google_auth",
        });
        console.log("Google user added to Firestore");
      } else {
        console.log("Google user already exists in Firestore");
      }
    } catch (error) {
      console.error("Google Sign-In error:", error);
      alert("Google Sign-In failed. Check console.");
    }
  };

  return (
    <div className="reg-part1">
      <div className="reg-content">
        <form onSubmit={handleSubmit(onSubmit)}>
            <h1>Register Now</h1>

             <input {...register("name")} type="text" placeholder="Name..." className="inp-get" />
             <p className="error">{errors.name?.message}</p>

             <input {...register("email")} type="email" placeholder="Enter your Email..." className="inp-get" />
             <p className="error">{errors.email?.message}</p>

             <input {...register("password")} type="password" placeholder="Enter your password" className="inp-get" />
             <p className="error">{errors.password?.message}</p>

             <button type="submit" className="but1" disabled={!isValid}>Register</button>
             <p>or</p>
             <button type="button" className="but2" onClick={handleGoogleSignIn}>Continue with Google</button>
             <p>Already have an account? Login</p>
        </form>
      </div>
    </div>
  );
};

export default Reg;




// import React from "react";
// import "./Register.css";
// import { useForm } from "react-hook-form";
// import * as yup from "yup";
// import { yupResolver } from "@hookform/resolvers/yup";
// import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
// import { app } from "./firebase";

// // console.log("React.useRef exists?:", React && typeof React.useRef); 
// const auth = getAuth(app);
// const provider = new GoogleAuthProvider();

// const schema = yup.object().shape({
//   name: yup.string().required("Name is mandatory"),
//   email: yup.string().email("Please enter a valid Email").required("Enter the Email"),
//   password: yup.string().required("Please enter a Password").min(4, "Minimum 4 chars required").max(15, "Enter up to 15 chars only"),
// });

// const Reg = () => {
//   const { register,handleSubmit,formState: { errors, isValid },reset,} = useForm({
//     resolver: yupResolver(schema),
//     mode: "onChange",
//   });
   
//       const handleGoogleSignIn = () => {
//       signInWithPopup(auth, provider)
//         .then((result) => {
//           const user = result.user;
//           console.log("Google user info:", user);
//           alert(`Welcome ${user.displayName || user.email}`);
//         })
//         .catch((error) => {
//           console.error("Google Sign-In error:", error);
//           alert("Google Sign-In failed. Check console for details.");
//         });
//     };

//   const onSubmit = (data) => {
//     console.log("Submitted data:", data);
//     reset();
//   };

//   console.log("errors:", errors);
//   return (
//     <div className="reg-part1">
//       <div className="reg-content">
//         <form onSubmit={handleSubmit(onSubmit)}>
//           <h1>Register Now</h1>

//           <input {...register("name")} type="text" placeholder="Name..." className="inp-get" />
//           <p className="error">{errors.name?.message}</p>

//           <input {...register("email")} type="email" placeholder="Enter your Email..." className="inp-get" />
//           <p className="error">{errors.email?.message}</p>

//           <input {...register("password")} type="password" placeholder="Enter your password" className="inp-get" />
//           <p className="error">{errors.password?.message}</p>

//           <button type="submit" id="submit" className="but1" disabled={!isValid}>
//             Register
//           </button>

//           <p>or</p>
//           <button type="button" className="but2"  onClick={handleGoogleSignIn}  >Continue with Google</button>

//           <p>Already have an account? Login</p>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Reg;
