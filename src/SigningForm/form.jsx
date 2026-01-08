// // npm install yup @hookform/resolvers   
// import React from 'react';
// import "./form.css";
// import {useForm} from 'react-hook-form';
// import * as yup from  'yup';
// import { yupResolver } from '@hookform/resolvers/yup';

// const schema = yup.object().shape({
//     firstName: yup.string().required('First Name is mandatory'),
//     lastName: yup.string().required('Last Name is mandatory'),
//     email: yup.string().email('Pls enter valid Email').required('Enter Email'),
//     age: yup.number().integer().positive().required(),
//     password: yup.string().required().min(4,'Minimum 4 chars required').max(15,'Enter upto 15 chars only'),
//     confirmPassword : yup.string().oneOf([yup.ref("password"),null]),
// })

// function form(){
//     const{ register,handleSubmit,formState :{errors,isValid,isDirty}}=useForm({
//           resolver: yupResolver(schema), 
//           mode:'onChange'
//     });
//     console.log(errors)
//     return(
//         <div className='Form'>
//             <div className='title'>Sign up</div>
//             <div className='inputs'>
//                      <form onSubmit={handleSubmit((data)=>{
//                         console.log(data)
//                       })}>
//                     <input {...register('firstName')} placeholder="First Name..."/>
//                       <p>{errors.firstName?.message}</p>
//                     <input {...register('lastName')} placeholder="Last Name..."/>
//                      <p>{errors.lastName?.message}</p>
//                     <input {...register('email')} placeholder="Email..."/>
//                       <p>{errors.email?.message}</p>
//                     <input {...register('age')} placeholder="Age..."/>
//                       <p>{errors.age?.message}</p>   
//                     <input {...register('password')} type="password" placeholder='Password...'/>   
//                      <p>{errors.password?.message}</p>
//                     <input {...register('confirmPassword')} type="password" placeholder="Confirm Password"/>
//                      <p>{errors.confirmPassword?.message}</p>
//                     <input type="submit" id="submit" disabled={isDirty && !isValid}/>
//                 </form>
//             </div>
//         </div>
//     )
// }
// export default form;