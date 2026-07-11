import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { createContext, useEffect, useState } from "react";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export let CardContext = createContext();

export default function ContextProvider({ children }) {
    const [card, setCard] = useState([]);
    const [Count, setCount] = useState(null)

    const notifyAdd = (message) => {
        toast(message, {
            position: "top-right",
            autoClose: 2500,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            icon: "✅", // تغير الأيقونة لو عايز
            style: {
                backgroundColor: "#52c41a", // أخضر
                color: "#ffffff",
                borderRadius: "8px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
            }
        });
    };
    const notifyupSuccess = (message) => {
        toast(message, {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            icon: "🚫", // أي إيموجي أو أيقونة من مكتبة
            style: {
                backgroundColor: "#ff4d4f", // أحمر
                color: "#fff"               // نص أبيض
            }
        });
    };

    const notifyUpdate = (message) => {
        toast(message, {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            icon: "🔄", // أيقونة مخصصة (ممكن تغيرها لأي إيموجي أو React node)
            style: {
                backgroundColor: "#1890ff", // لون الخلفية (هنا أزرق للتحديث)
                color: "#ffffff",           // لون النص
                borderRadius: "8px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
            }
        });
    };



    function getCart() {
        return axios.get(`https://ecommerce.routemisr.com/api/v1/cart`, {
            headers: { token: localStorage.getItem('token') }
        });
    }

    let { data } = useQuery({
        queryKey: ["cartProdect"],
        queryFn: getCart ,
        gcTime:300,
        staleTime:500 ,
        refetchInterval:500
    });

    useEffect(() => {
        if (data?.data) {
            setCard(data.data);
        }
    }, [data]);

    async function addToCard(productId) {
        try {
            let { data } = await axios.post(
                `https://ecommerce.routemisr.com/api/v1/cart`,
                { productId },
                { headers: { token: localStorage.getItem("token") } }
            );
            getCart();
            notifyAdd("Added prodect to cart ");
        } catch (err) {
            console.log(err);
        }
    }

    async function updateCard(productId, count) {
        try {
            let { data } = await axios.put(
                `https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
                { count },
                { headers: { token: localStorage.getItem("token") } }
            );
            getCart();
            notifyUpdate("Cart updated successfully!");
        } catch (err) {
            console.log(err);
        }
    }

    async function remove(productId) {
        try {
            let { data } = await axios.delete(
                `https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
                { headers: { token: localStorage.getItem("token") } }
            );
            getCart();
            notifyupSuccess(" ٌRemoved Prodect from cart!");
        } catch (err) {
            console.log(err);
        }
    }

    async function ClearAll() {
        try {
            let { data } = await axios.delete(
                `https://ecommerce.routemisr.com/api/v1/cart`,
                { headers: { token: localStorage.getItem("token") } }
            );
            getCart();
            notifyupSuccess("All Prodect cleared from cart!");
        } catch (err) {
            console.log(err);
        }
    }

    return (
        <CardContext.Provider value={{ addToCard, updateCard, remove, getCart, card, ClearAll, Count, setCount }}>
            {children}
            <ToastContainer />
        </CardContext.Provider>
    );
}
