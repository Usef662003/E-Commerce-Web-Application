import React, { useContext, useState } from 'react'
import imgRegiter from '../../../src/images/regster.png'
import { useFormik } from 'formik'
import * as Yup from 'yup';
import axios from 'axios';
import { NavLink, useNavigate } from 'react-router-dom';
import { userContext } from '../../Context/userContext';

export default function Register() {

  let { setUserToken } = useContext(userContext)

  const [apiErrors, setApiErrors] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  let navigate = useNavigate()
  async function register(valu) {
    try {
      setIsLoading(true)
      setApiErrors(null)
      let { data } = await axios.post(`https://ecommerce.routemisr.com/api/v1/auth/signup`, valu)
      // console.log(data.token);
      localStorage.setItem('token', data.token)
      setUserToken(data.token)
      setIsLoading(false)
      navigate("/")



    } catch (err) {
      setIsLoading(false)
      // console.log(err.response.data.message);
      setApiErrors(err.response.data.message)
    }
  }

  let validationSchema = Yup.object().shape({
    name: Yup.string()
      .required("The name is required")
      .min(3, "The min length is 3")
      .max(20, "The max length is 20"),

    email: Yup.string()
      .required("The email is required")
      .email("Invalid email address"),

    password: Yup.string()
      .required("The password is required")
      .min(6, "Password must be at least 6 characters")
      .matches(/[A-Z]/, "Password must contain at least one uppercase letter")
      .matches(/[a-z]/, "Password must contain at least one lowercase letter")
      .matches(/[0-9]/, "Password must contain at least one number"),

    rePassword: Yup.string()
      .required("You must confirm your password")
      .oneOf([Yup.ref('password')], "Passwords do not match"),

    phone: Yup.string()
      .required("Phone is required")
      .matches(/^01[0125][0-9]{8}$/, "Phone number is invalid (must be an Egyptian number)"),
  });


  const formik = useFormik({
    initialValues: {
      name: '',
      email: '',
      password: '',
      rePassword: '',
      phone: ''
    }, validationSchema: validationSchema
    , onSubmit: register


  })




  return (
    <>
      <div className="grid grid-cols-6  justify-center items-center">
        <div className="col-span-6 lg:col-span-3">
          <img src={imgRegiter} className='w-full block ' alt="" />
        </div>
        <div className="col-span-6 lg:col-span-3">

          <form onSubmit={formik.handleSubmit} className="max-w-md mx-auto text-black shadow-md p-4 rounded-md ">
            <h2 className='mb-4 text-start text-blue-700  text-2xl'>Register</h2>
            <div className="relative z-0 w-full mb-5 group">
              <input value={formik.values.name} onBlur={formik.handleBlur} onChange={formik.handleChange} type="text" name="name" id="name" className="block py-2.5 px-0 w-full text-sm text-blue-950 bg-transparent border-0 border-b-2 border-gray-300 appearance-none  dark:border-gray-600  dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer " placeholder=" " required />
              <label htmlFor="name" className="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"> Name</label>
            </div>
            {
              formik.errors.name && formik.touched.name &&
              <div className="text-red-500 text-sm mt-1" role="alert">
                {formik.errors.name}
              </div>
            }

            <div className="relative z-0 w-full mb-5 group">
              <input value={formik.values.email} onBlur={formik.handleBlur} onChange={formik.handleChange} type="email" name="email" id="email" className="block py-2.5 px-0 w-full text-sm text-blue-950 bg-transparent border-0 border-b-2 border-gray-300 appearance-none  dark:border-gray-600  dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer " placeholder=" " required />
              <label htmlFor="email" className="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Email</label>
            </div>
            {
              formik.errors.email && formik.touched.email &&
              <div className="text-red-500 text-sm mt-1" role="alert">
                {formik.errors.email}
              </div>
            }

            <div className="relative z-0 w-full mb-5 group">
              <input value={formik.values.phone} onBlur={formik.handleBlur} onChange={formik.handleChange} type="tel" name="phone" id="phone" className="block py-2.5 px-0 w-full text-sm text-blue-950 bg-transparent border-0 border-b-2 border-gray-300 appearance-none  dark:border-gray-600  dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer " placeholder=" " required />
              <label htmlFor="phone" className="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Phone</label>
            </div>
            {
              formik.errors.phone && formik.touched.phone &&
              <div className="text-red-500 text-sm mt-1" role="alert">
                {formik.errors.phone}
              </div>
            }

            <div className="relative z-0 w-full mb-5 group">
              <input value={formik.values.password} onBlur={formik.handleBlur} onChange={formik.handleChange} type="password" name="password" id="password" className="block py-2.5 px-0 w-full text-sm text-blue-950 bg-transparent border-0 border-b-2 border-gray-300 appearance-none  dark:border-gray-600  dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer " placeholder=" " required />
              <label htmlFor="password" className="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Password</label>
            </div>
            {
              formik.errors.password && formik.touched.password &&
              <div className="text-red-500 text-sm mt-1" role="alert">
                {formik.errors.password}
              </div>
            }

            <div className="relative z-0 w-full mb-5 group">
              <input value={formik.values.rePassword} onBlur={formik.handleBlur} onChange={formik.handleChange} type="password" name="rePassword" id="rePassword" className="block py-2.5 px-0 w-full text-sm text-blue-950 bg-transparent border-0 border-b-2 border-gray-300 appearance-none  dark:border-gray-600  dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer " placeholder=" " required />
              <label htmlFor="rePassword" className="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Repassword</label>
            </div>
            {
              formik.errors.rePassword && formik.touched.rePassword &&
              <div className="text-red-500 text-sm mt-1" role="alert">
                {formik.errors.rePassword}
              </div>
            }


            {
              apiErrors &&
              <div className="p-2 mt-4 mb-3 text-[16px] text-red-950 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400" role="alert">
                {apiErrors}
              </div>
            }

            {isLoading ?
              <button type="button" className=" text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-lg rounded-lg text-[20px] w-full  px-2 py-1  text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                <i className=" fa-solid fa-spinner fa-spin"></i>
              </button>
              :
              <button type="submit" className=" text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full mb-3  px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Submit</button>
            }
            <div className="flex justify-start items-center">
              <p className='pe-1 '>You have an account ? </p>
              <NavLink to={"/Login"}>
                <p className='text-blue-700'> Sign in</p>
              </NavLink>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}
