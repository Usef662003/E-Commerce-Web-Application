import React, { useContext, useState, useRef, useEffect } from 'react';
import img1 from '../../../src/images/freshcart-logo.svg';
import { NavLink, useNavigate } from 'react-router-dom';
import { userContext } from '../../Context/userContext';
import { CardContext } from '../../Context/CartContext';

export default function Navbar() {
    const [showMenu, setShowMenu] = useState(false);
    const menuRef = useRef(null); // ✅ reference للـ menu
    let { userToken, setUserToken } = useContext(userContext);
    let { Count } = useContext(CardContext);
    let Navigate = useNavigate();

    function Logout() {
        localStorage.removeItem('token');
        setUserToken(null);
        Navigate('/login');
    }

    // 🔹 ستايل ثابت لللينكات
    const linkClass = ({ isActive }) =>
        `p-1 px-3 text-[14px] font-[600] transition-all rounded 
         ${isActive ? "bg-blue-600 text-white" : "text-[#6b7280] hover:text-blue-600"}`;

    // ✅ close menu لو دوست بره
    useEffect(() => {
        function handleClickOutside(e) {
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                setShowMenu(false);
            }
        }
        if (showMenu) {
            document.addEventListener("mousedown", handleClickOutside);
        } else {
            document.removeEventListener("mousedown", handleClickOutside);
        }
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [showMenu]);

    return (
        <div className="bg-[#ededed] fixed top-0 left-0 right-0 shadow-md py-3 z-50">
            <div className="container mx-auto flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center">
                    <img src={img1} className="w-[120px]" alt="logo" />
                </div>

                {/* Links (Desktop) */}
                {userToken && (
                    <ul className="hidden lg:flex space-x-4">
                        <li><NavLink to="/" className={linkClass}>Home</NavLink></li>
                        <li><NavLink to="/Prodects" className={linkClass}>Products</NavLink></li>
                        <li><NavLink to="/Brands" className={linkClass}>Brands</NavLink></li>
                        <li><NavLink to="/categories" className={linkClass}>Categories</NavLink></li>
                        <li><NavLink to="/AllOrder" className={linkClass}>All Order</NavLink></li>
                    </ul>
                )}

                {/* Right side (Desktop) */}
                <div className="hidden lg:flex items-center space-x-3">
                    {userToken ? (
                        <>
                            <NavLink to="/Wishlist">
                                <i className="text-blue-600 text-[20px] fa-solid fa-heart "></i>
                            </NavLink>
                            <NavLink to="/Card" className="relative">
                                <i className="text-blue-600 text-[20px] fa-solid fa-cart-arrow-down"></i>
                                {Count > 0 && (
                                    <span className="absolute -top-2 -right-2 bg-white text-blue-600 font-[700] text-[12px] px-1 rounded-full">
                                        {Count}
                                    </span>
                                )}
                            </NavLink>
                            <div onClick={Logout} className="text-[#6b7280] hover:text-blue-600 text-[14px] font-[600] ">
                                Logout <i className="fa-solid fa-right-long text-[12px]"></i>
                            </div>
                        </>
                    ) : (
                        <>
                            <NavLink to="/register" className={linkClass}>Register</NavLink>
                            <NavLink to="/login" className={linkClass}>Login</NavLink>
                        </>
                    )}
                </div>

                {/* Mobile Menu Icon */}
                <div className="lg:hidden flex items-center space-x-3">
                    {userToken ? (
                        <>
                            <NavLink to="/Card" className="relative">
                                <i className="text-blue-600 text-[22px] fa-solid fa-cart-arrow-down"></i>
                                {Count > 0 && (
                                    <span className="absolute -top-2 -right-2 bg-white text-blue-600 font-[700] text-[12px] px-1 rounded-full">
                                        {Count}
                                    </span>
                                )}
                            </NavLink>
                            <i
                                className="text-blue-600 text-[22px] fa-solid fa-bars cursor-pointer"
                                onClick={() => setShowMenu(!showMenu)}
                            ></i>
                        </>
                    ) : (
                        <i
                            className="text-blue-600 text-[22px] fa-solid fa-bars cursor-pointer"
                            onClick={() => setShowMenu(!showMenu)}
                        ></i>
                    )}
                </div>
            </div>

            {/* Mobile Menu */}
            {showMenu && (
                <div ref={menuRef} className="lg:hidden bg-white shadow-md mt-2 p-4 rounded absolute w-full left-0">
                    <ul className="space-y-3">
                        <li><NavLink to="/" onClick={() => setShowMenu(false)} className={linkClass}>Home</NavLink></li>
                        <li><NavLink to="/Prodects" onClick={() => setShowMenu(false)} className={linkClass}>Products</NavLink></li>
                        <li><NavLink to="/Brands" onClick={() => setShowMenu(false)} className={linkClass}>Brands</NavLink></li>
                        <li><NavLink to="/categories" onClick={() => setShowMenu(false)} className={linkClass}>Categories</NavLink></li>
                        <li><NavLink to="/AllOrder" onClick={() => setShowMenu(false)} className={linkClass}>All Order</NavLink></li>
                        {userToken ? (
                            <>
                                <li><NavLink to="/Wishlist" onClick={() => setShowMenu(false)} className={linkClass}>Wishlist</NavLink></li>
                                <li onClick={Logout} className="text-red-600 font-[600]">Logout</li>
                            </>
                        ) : (
                            <>
                                <li><NavLink to="/login" onClick={() => setShowMenu(false)} className={linkClass}>Login</NavLink></li>
                                <li><NavLink to="/register" onClick={() => setShowMenu(false)} className={linkClass}>Register</NavLink></li>
                            </>
                        )}
                    </ul>
                </div>
            )}
        </div>
    );
}
