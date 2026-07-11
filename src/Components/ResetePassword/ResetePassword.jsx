import axios from 'axios'
import { useFormik } from 'formik';
import React from 'react'
import { useNavigate } from 'react-router-dom';
import * as Yup from 'yup';

export default function ResetPassword() {
  let navigate = useNavigate();

  async function resetPass(values) {
    try {
      let { data } = await axios.put(
        `https://ecommerce.routemisr.com/api/v1/auth/resetPassword`,
        values
      );
      console.log(data);
      navigate('/login');
    } catch (err) {
      console.error(err.response?.data || err);
    }
  }

  let validationSchema = Yup.object().shape({
    newPassword: Yup.string()
      .required("The password is required")
      .min(6, "Password must be at least 6 characters")
      .matches(/[A-Z]/, "Password must contain at least one uppercase letter")
      .matches(/[a-z]/, "Password must contain at least one lowercase letter")
      .matches(/[0-9]/, "Password must contain at least one number"),
  });

  let formik = useFormik({
    initialValues: {
      email:"",
      newPassword: ''
    },
    validationSchema: validationSchema,
    onSubmit: resetPass
  });

  return (
    <form onSubmit={formik.handleSubmit} className="max-w-md mx-auto">
      <div className="relative z-0 w-full mb-5 group">
        <input
          onChange={formik.handleChange}
          value={formik.values.email}
          onBlur={formik.handleBlur}
          type="email"
          name="email"
          id="email"
          className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent 
                     border-0 border-b-2 border-gray-300 appearance-none 
                     focus:outline-none focus:ring-0 focus:border-blue-600 peer"
          placeholder=" "
        />
        <label
          htmlFor="email"
          className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 
                     transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] 
                     peer-focus:text-blue-600 peer-placeholder-shown:scale-100 
                     peer-placeholder-shown:translate-y-0 peer-focus:scale-75 
                     peer-focus:-translate-y-6"
        >
          Email
        </label>
      </div>
      <div className="relative z-0 w-full mb-5 group">
        <input
          onChange={formik.handleChange}
          value={formik.values.newPassword}
          onBlur={formik.handleBlur}
          type="password"
          name="newPassword"
          id="newPassword"
          className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent 
                     border-0 border-b-2 border-gray-300 appearance-none 
                     focus:outline-none focus:ring-0 focus:border-blue-600 peer"
          placeholder=" "
        />
        <label
          htmlFor="newPassword"
          className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 
                     transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] 
                     peer-focus:text-blue-600 peer-placeholder-shown:scale-100 
                     peer-placeholder-shown:translate-y-0 peer-focus:scale-75 
                     peer-focus:-translate-y-6"
        >
          New Password
        </label>
      </div>
      <button
        type="submit"
        className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 
                   focus:outline-none focus:ring-blue-300 font-medium rounded-lg 
                   text-sm w-full px-5 py-2.5 text-center"
      >
        Submit  
      </button>
    </form>
  );
}
