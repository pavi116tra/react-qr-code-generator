// npm install yup @hookform/resolvers
// Form1.jsx
import React from 'react';
import "./form.css";
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';

// Schema
const schema = yup
  .object({
    firstName: yup.string().required('First Name is mandatory'),
    lastName: yup.string().required('Last Name is mandatory'),
    email: yup.string().email('Please enter a valid email').required('Enter Email'),
    age: yup
      .number()
      .typeError('Age must be a number')
      .integer('Age must be integer')
      .positive('Age must be positive')
      .min(1, 'Enter a realistic age')
      .required('Age is required'),
    password: yup
      .string()
      .required('Password is required')
      .min(4, 'Minimum 4 chars required')
      .max(15, 'Enter up to 15 chars only'),
    confirmPassword: yup
      .string()
      .oneOf([yup.ref('password'), null], 'Passwords must match')
      .required('Confirm your password'),
  })
  .required();

function Form1() {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isDirty },
  } = useForm({
    resolver: yupResolver(schema),
    mode: 'onChange',
  });

  const onSubmit = (data) => {
    console.log('Validated data:', data);
    // handle submit...
  };

  return (
    <div className="Form">
      <div className="title">Sign up</div>
      <div className="inputs">
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <input {...register('firstName')} placeholder="First Name..." />
          <p className="error">{errors.firstName?.message}</p>

          <input {...register('lastName')} placeholder="Last Name..." />
          <p className="error">{errors.lastName?.message}</p>

          <input {...register('email')} placeholder="Email..." />
          <p className="error">{errors.email?.message}</p>

          {/* register age as number so Yup sees a number */}
          <input {...register('age', { valueAsNumber: true })} placeholder="Age..." />
          <p className="error">{errors.age?.message}</p>

          <input {...register('password')} type="password" placeholder="Password..." />
          <p className="error">{errors.password?.message}</p>

          <input
            {...register('confirmPassword')}
            type="password"
            placeholder="Confirm Password"
          />
          <p className="error">{errors.confirmPassword?.message}</p>

          <button type="submit" id="submit" disabled={isDirty && !isValid}>
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

export default Form1;
