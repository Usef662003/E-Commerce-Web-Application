import { useFormik } from 'formik';
import imgLogin from "../../images/login.png";
import React, { useContext, useState } from 'react';
import * as Yup from 'yup';
import axios from 'axios';
import { NavLink, useNavigate } from 'react-router-dom';
import { userContext } from '../../Context/userContext';

export default function Login() {

    let { userToken ,setUserToken }= useContext(userContext)
    
    const [isLoading, setIsLoading] = useState(false)
    const [apiErrors, setApiErrors] = useState(null)

    let navegate = useNavigate()

    async function loginf(values) {
        try {
            setIsLoading(true)
            let { data } = await axios.post(`https://ecommerce.routemisr.com/api/v1/auth/signin`, values)
            console.log(data.token);
            setIsLoading(false)
            localStorage.setItem('token', data.token)
            setUserToken(data.token)
            console.log(userToken);
            
            navegate('/')
        } catch (err) {
            setIsLoading(false)
            console.log(err.response.data.message);
            setApiErrors(err.response.data.message);
        }

    }

    let validationSchema = Yup.object().shape({
        email: Yup.string()
            .required("The email is required")
            .email("Invalid email address"),

        password: Yup.string()
            .required("The password is required")
            .min(6, "Password must be at least 6 characters")
            .matches(/[A-Z]/, "Password must contain at least one uppercase letter")
            .matches(/[a-z]/, "Password must contain at least one lowercase letter")
            .matches(/[0-9]/, "Password must contain at least one number"),
    });

    let formik = useFormik({
        initialValues: {
            email: '',
            password: ''
        },
        validationSchema: validationSchema,
        onSubmit: loginf
    });

    return (
        <>
            <div className="grid grid-cols-6 items-center min-h-screen  p-4">
                <div className="col-span-6 lg:col-span-3">
                    <img src={imgLogin} className="w-full block" alt="Login visual" />
                </div>
                <div className="col-span-6 lg:col-span-3">
                    <form onSubmit={formik.handleSubmit} className="max-w-md mx-auto  p-4 rounded-lg shadow-md">
                        <h2 className='mb-4 text-start text-blue-700  text-2xl'>Login</h2>

                        <div className="relative z-0 w-full mb-5 group">
                            <input
                                value={formik.values.email}
                                onBlur={formik.handleBlur}
                                onChange={formik.handleChange}
                                type="email"
                                name="email"
                                id="email"
                                className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                                placeholder=" "
                            />
                            <label htmlFor="email" className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:text-blue-600">
                                Email
                            </label>
                            {formik.touched.email && formik.errors.email && (
                                <div className="text-red-500 text-sm mt-1">{formik.errors.email}</div>
                            )}
                        </div>

                        <div className="relative z-0 w-full mb-5 group">
                            <input
                                value={formik.values.password}
                                onBlur={formik.handleBlur}
                                onChange={formik.handleChange}
                                type="password"
                                name="password"
                                id="password"
                                className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                                placeholder=" "
                            />
                            <label htmlFor="password" className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:text-blue-600">
                                Password
                            </label>
                            {formik.touched.password && formik.errors.password && (
                                <div className="text-red-500 text-sm mt-1">{formik.errors.password}</div>
                            )}
                        </div>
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
                            <button type="submit" className=" text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full mb-3  px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800" > Login </button>
                        }
                        <div className="flex justify-start items-center">
                        <p className='pe-1 '>You don't have an account ? </p>
                            <NavLink to={"/register"}>
                                <p className='text-blue-700'> Sign Up</p>
                            </NavLink>
                        </div>
                        <NavLink to={"/ForgetPassword"}>
                            <p className='text-blue-700'>Forget your Password ?</p>
                        </NavLink>
                    </form>

                </div>

            </div>
        </>
    );
}
