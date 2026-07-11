import axios from 'axios';
import { useFormik } from 'formik';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as Yup from 'yup';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function ResatCode() {
    const [isLoading, setIsLoading] = useState(false);
    let navigate = useNavigate();

    async function reset(values) {
        try {
            setIsLoading(true);
            let { data } = await axios.post(
                `https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode`,
                values
            );
            setIsLoading(false);
            toast.success("Code verified successfully! You can now log in.", {
                position: "top-right",
                autoClose: 3000
            });
            setTimeout(() => {
                navigate("/ResetePassword");
            }, 1500);
        } catch (err) {
            console.log(err);
            setIsLoading(false);
            toast.error("Invalid or expired code!", {
                position: "top-right",
                autoClose: 3000
            });
        }
    }

    let validationSchema = Yup.object().shape({
        resetCode: Yup.string()
            .required("The code is required")
    });

    let formik = useFormik({
        initialValues: {
            resetCode: ''
        },
        validationSchema: validationSchema,
        onSubmit: reset
    });

    return (
        <>
            <form onSubmit={formik.handleSubmit} className="max-w-md mx-auto my-12">
                <div className="relative z-0 w-full mb-5 group">
                    <input
                        onBlur={formik.handleBlur}
                        value={formik.values.resetCode}
                        onChange={formik.handleChange}
                        type="text"
                        name="resetCode"
                        id="resetCode"
                        className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none   focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                        placeholder=" "
                    />
                    <label htmlFor="resetCode"
                        className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 transform   -translate-y-6 scale-75 top-3 -z-10 origin-[0]   peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0   peer-focus:scale-75 peer-focus:-translate-y-6">
                        Code
                    </label>
                </div>

                {formik.errors.resetCode && formik.touched.resetCode && (
                    <p className="text-red-500 text-sm mb-3">{formik.errors.resetCode}</p>
                )}

                {isLoading ? (
                    <button
                        type="button"
                        className="text-white bg-blue-700 font-lg rounded-lg text-[20px] w-full px-2 py-1 text-center"
                    >
                        <i className="fa-solid fa-spinner fa-spin"></i>
                    </button>
                ) : (
                    <button
                        type="submit"
                        className="text-white bg-blue-700 font-medium rounded-lg text-sm w-full mb-3 px-5 py-2.5 text-center"
                    >
                        Submit
                    </button>
                )}
            </form>
            <ToastContainer />
        </>
    );
}
