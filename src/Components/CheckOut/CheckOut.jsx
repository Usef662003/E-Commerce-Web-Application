import React from 'react'

export default function CheckOut() {
  return (
    <div>CheckOut</div>
  )
}


// import { useFormik } from 'formik';
// import React, { useContext, useState } from 'react';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';
// import { CardContext } from '../../Context/CartContext';
// import { toast } from 'react-toastify';
// import { FaTimesCircle, FaCheckCircle } from 'react-icons/fa';

// export default function CheckOut() {
//     let { card } = useContext(CardContext);
//     const [isLoading, setIsLoading] = useState(false);
//     let navigate = useNavigate();

//     const notifyError = (msg) => {
//         toast.error(
//             <div className="flex items-center gap-2">
//                 <FaTimesCircle size={18} /> {msg}
//             </div>,
//             { position: "top-right", style: { backgroundColor: "#ff4d4f", color: "white" } }
//         );
//     };

//     const notifySuccess = (msg) => {
//         toast.success(
//             <div className="flex items-center gap-2">
//                 <FaCheckCircle size={18} /> {msg}
//             </div>,
//             { position: "top-right", style: { backgroundColor: "#4caf50", color: "white" } }
//         );
//     };

//     async function CheckOutf(shippingAddress) {
//         if (!card || !card._id) {
//             notifyError("No cart found!");
//             return;
//         }

//         try {
//             setIsLoading(true);
//             let { data } = await axios.post(
//                 `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${card._id}?url=http://localhost:3000`,
//                 { shippingAddress },
//                 { headers: { token: localStorage.getItem('token') } }
//             );

//             if (data.status === 'success' && data.session?.url) {
//                 notifySuccess("Redirecting to payment...");
//                 window.location.href = data.session.url;
//             } else {
//                 notifyError("Unexpected response from server.");
//             }
//         } catch (err) {
//             console.error(err);
//             notifyError("Checkout failed!");
//         } finally {
//             setIsLoading(false);
//         }
//     }

//     let formik = useFormik({
//         initialValues: { details: '', phone: '', city: '' },
//         onSubmit: CheckOutf
//     });

//     return (
//         <form onSubmit={formik.handleSubmit} className="max-w-md mx-auto p-4 rounded-lg">
//             <h2 className="mb-4 text-start text-blue-700 text-2xl">CheckOut</h2>

//             <div className="relative z-0 w-full mb-5 group">
//                 <input
//                     onBlur={formik.handleBlur}
//                     onChange={formik.handleChange}
//                     value={formik.values.details}
//                     type="text"
//                     name="details"
//                     id="details"
//                     className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 
//                                border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-blue-600 peer"
//                     placeholder=" "
//                     required
//                 />
//                 <label htmlFor="details" className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 
//                                transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:text-blue-600">
//                     Details
//                 </label>
//             </div>

//             <div className="relative z-0 w-full mb-5 group">
//                 <input
//                     onBlur={formik.handleBlur}
//                     onChange={formik.handleChange}
//                     value={formik.values.phone}
//                     type="tel"
//                     name="phone"
//                     id="phone"
//                     className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 
//                                border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-blue-600 peer"
//                     placeholder=" "
//                     required
//                 />
//                 <label htmlFor="phone" className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 
//                                transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:text-blue-600">
//                     Phone
//                 </label>
//             </div>

//             <div className="relative z-0 w-full mb-5 group">
//                 <input
//                     onBlur={formik.handleBlur}
//                     onChange={formik.handleChange}
//                     value={formik.values.city}
//                     type="text"
//                     name="city"
//                     id="city"
//                     className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 
//                                border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-blue-600 peer"
//                     placeholder=" "
//                     required
//                 />
//                 <label htmlFor="city" className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 
//                                transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:text-blue-600">
//                     City
//                 </label>
//             </div>

//             {isLoading ? (
//                 <button
//                     type="button"
//                     disabled
//                     className="text-white bg-blue-700 font-lg rounded-lg text-[20px] w-full px-2 py-1 text-center"
//                 >
//                     <i className="fa-solid fa-spinner fa-spin"></i>
//                 </button>
//             ) : (
//                 <button
//                     type="submit"
//                     disabled={!card || !card._id} // ✅ منع الضغط لو الكارت فاضي
//                     className="text-white bg-blue-700 hover:bg-blue-800 font-medium rounded-lg text-sm w-full mb-3 px-5 py-2.5 text-center"
//                 >
//                     CheckOut
//                 </button>
//             )}
//         </form>
//     );
// }
