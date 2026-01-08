import React from "react";
import "./CreativeSignUpForm.css";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { getFirestore, collection, query, where, getDocs, addDoc } from "firebase/firestore";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { app } from "./firebase"; // your Firebase config

// Initialize Firestore and Auth
const db = getFirestore(app);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

// Validation schema
const schema = yup.object().shape({
  email: yup.string().email("Please enter a valid Email").required("Enter the Email"),
  password: yup.string().required("Enter the Password").min(4, "Minimum 4 chars required").max(15, "Enter up to 15 chars only"),
});

const CreativeSignUpForm = () => {
  const { register, handleSubmit, formState: { errors, isValid }, reset } = useForm({
    resolver: yupResolver(schema),
    mode: "onChange",
  });

  // Login handler for typed email/password
  const onSubmit = async (data) => {
    try {
      const q = query(collection(db, "users"), where("email", "==", data.email));
      const querySnapshot = await getDocs(q);

      if (querySnapshot.empty) {
        alert("No account found with this email. Please register first.");
        return;
      }

      const userDoc = querySnapshot.docs[0];
      const userData = userDoc.data();

      if (userData.password === "google_auth") {
        alert("This account was created with Google Sign-In. Please use 'Continue with Google'.");
        return;
      }

      if (userData.password === data.password) {
        alert(`Login successful! Welcome ${userData.name || data.email}`);
        console.log("Logged in user:", userDoc.id, userData);
        reset();
      } else {
        alert("Incorrect password. Please try again.");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Login failed. Check console for details.");
    }
  };

  // Google Sign-In handler
 const handleGoogleSignIn = async () => {
  try {
    const result = await signInWithPopup(auth, provider);
    const user = result.user;

    const q = query(collection(db, "users"), where("email", "==", user.email));
    const querySnapshot = await getDocs(q);

    if (querySnapshot.empty) {
      alert("We couldn't find an account for this Google email. Please complete registration.");
      // Redirect to register page and include email+name in query params (URL-encoded).
      // const params = new URLSearchParams({
      //   email: user.email || "",
      //   name: user.displayName || ""
      // });
      // window.location.href = `/register?${params.toString()}`;
      return;
    }

    alert(`Welcome back ${user.displayName || user.email}!`);
    // proceed with post-login flow
  } catch (error) {
    console.error("Google Sign-In error:", error);
    alert("Google Sign-In failed. Check console.");
  }
};


  return (
    <div className="form">
      <div className="form-content">
        <form onSubmit={handleSubmit(onSubmit)}>
            <h1>Login Here</h1>

            <div className="form-bt">
                   <input {...register("email")} type="email" placeholder="Enter your Email" className="inp1" />
                   <p className="error">{errors.email?.message}</p>

                   <input {...register("password")} type="password" placeholder="Enter your Password" className="inp2" />
                   <p className="error">{errors.password?.message}</p>
            </div>
               <p className="fp">Forgot password?</p>
               <button type="submit" id="submit" className="rg1" disabled={!isValid}> Login</button>
               <p>or</p>
               <button type="button" className="rg2" onClick={handleGoogleSignIn}>Continue with Google</button>
               <p className="p-tag">Already did not have an account? Register</p>
        </form>
      </div>
    </div>
  );
};

export default CreativeSignUpForm;


// import React from "react";
// import "./CreativeSignUpForm.css";
// import { useForm } from "react-hook-form";
// import * as yup from "yup";
// import { yupResolver } from "@hookform/resolvers/yup";
// import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
// import { app } from "./firebase"; // make sure this points to your firebase.js file

// // console.log("React import:", React);
// // console.log("React.useRef exists?:", React && typeof React.useRef); 
// // const auth = getAuth(app);
// // const provider = new GoogleAuthProvider();

// const schema = yup.object().shape({
//   email: yup.string().email("Pls enter valid Email").required("Enter the Email"),
//   password: yup.string().required("Enter the Password").min(4, "Minimum 4 chars required").max(15, "Enter upto 15 chars only"),
// });

// const CreativeSignUpForm = () => {
//   const {register,handleSubmit,formState: { errors, isValid, isDirty },reset} = useForm({
//     resolver: yupResolver(schema),
//     mode: "onChange",
//   });

//   // submit handler
//   const onSubmit = (data) => {
//     console.log("submitted data:", data);
//     reset()
//   };

//   //   const handleGoogleSignIn = () => {
//   //   signInWithPopup(auth, provider)
//   //     .then((result) => {
//   //       const user = result.user;
//   //       console.log("Google user info:", user);
//   //       alert(`Welcome ${user.displayName || user.email}`);
//   //     })
//   //     .catch((error) => {
//   //       console.error("Google Sign-In error:", error);
//   //       alert("Google Sign-In failed. Check console for details.");
//   //     });
//   // };

//   console.log("errors:", errors);
//   return (
//     <div className="form">
//       <div className="form-content">
//           <form onSubmit={handleSubmit(onSubmit)}>
//                 <h1>Login Here</h1>

//                 <div className="form-bt">
//                        <input {...register("email")} type="email" placeholder="Enter your Email" className="inp1" />
//                              <p className="error">{errors.email?.message}</p>
//                        <input {...register("password")} type="password" placeholder="Enter your Password" className="inp2" />
//                              <p className="error">{errors.password?.message}</p>
//                 </div>

//                  <p className="fp">Forgot password?</p>

//                  {/* recommended: disable until form is valid */}
//                  <button type="submit" id="submit" className="rg1" disabled={!isValid}> Login</button>
//                  <p>or</p>
//                  {/* <button type="button" className="rg2" onClick={handleGoogleSignIn} >Continue with Google </button> */}
//                   <button type="button" className="rg2" >Continue with Google </button>
//                  <p className="p-tag">Already didnot have an account? Register</p>
//          </form>
//       </div>
//     </div>
//   );
// };

// export default CreativeSignUpForm;


                                            //  Only for local storage Form validation 

// import React from "react";
// import "./CreativeSignUpForm.css";
// import { useForm } from "react-hook-form";
// import * as yup from "yup";
// import { yupResolver } from "@hookform/resolvers/yup";
// import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
// import { app } from "./firebase"; // make sure this points to your firebase.js file

// // console.log("React import:", React);
// // console.log("React.useRef exists?:", React && typeof React.useRef); 
// const auth = getAuth(app);
// const provider = new GoogleAuthProvider();

// const schema = yup.object().shape({
//   email: yup.string().email("Pls enter valid Email").required("Enter the Email"),
//   password: yup.string().required("Enter the Password").min(4, "Minimum 4 chars required").max(15, "Enter upto 15 chars only"),
// });

// const CreativeSignUpForm = () => {
//   const {register,handleSubmit,formState: { errors, isValid, isDirty },reset} = useForm({
//     resolver: yupResolver(schema),
//     mode: "onChange",
//   });

//   // submit handler
//   const onSubmit = (data) => {
//     console.log("submitted data:", data);
//     reset()
//   };

//     const handleGoogleSignIn = () => {
//     signInWithPopup(auth, provider)
//       .then((result) => {
//         const user = result.user;
//         console.log("Google user info:", user);
//         alert(`Welcome ${user.displayName || user.email}`);
//       })
//       .catch((error) => {
//         console.error("Google Sign-In error:", error);
//         alert("Google Sign-In failed. Check console for details.");
//       });
//   };

//   console.log("errors:", errors);
//   return (
//     <div className="form">
//       <div className="form-content">
//           <form onSubmit={handleSubmit(onSubmit)}>
//                 <h1>Register Here</h1>

//                 <div className="form-bt">
//                        <input {...register("email")} type="email" placeholder="Enter your Email" className="inp1" />
//                              <p className="error">{errors.email?.message}</p>
//                        <input {...register("password")} type="password" placeholder="Enter your Password" className="inp2" />
//                              <p className="error">{errors.password?.message}</p>
//                 </div>

//                  <p className="fp">Forgot password?</p>

//                  {/* recommended: disable until form is valid */}
//                  <button type="submit" id="submit" className="rg1" disabled={!isValid}> Register</button>
//                  <p>or</p>
//                  <button type="button" className="rg2" onClick={handleGoogleSignIn} >Register using Google </button>
//          </form>
//       </div>
//     </div>
//   );
// };

// export default CreativeSignUpForm;
