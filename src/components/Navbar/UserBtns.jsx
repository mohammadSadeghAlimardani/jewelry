import { FaRegUser } from "react-icons/fa";
import { IoIosSearch } from "react-icons/io";
import { IoBagHandleOutline } from "react-icons/io5";
import { FaBars } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../../App";

const UserBtns = () => {
    const { isShowSidebar, setIsShowSidebar, user, setUser } =
        useContext(AppContext);

    return (
        <ul className="user-btns">
            <NavLink to="/search" className="link search-btn">
                <IoIosSearch />
            </NavLink>
            {user ? (
                <NavLink className="link profile-btn" to="/user">
                    <FaRegUser />
                </NavLink>
            ) : (
                <NavLink to="/login" className="btn btn-main register-btn">
                    login
                </NavLink>
            )}
            <NavLink to="/cart" className="link cart-btn">
                <IoBagHandleOutline />
                {user ? <span>{user?.cart?.length}</span> : ""}
            </NavLink>
            <button
                className="link show-sidebar-btn"
                onClick={(event) => setIsShowSidebar(true)}
            >
                <FaBars />
            </button>
        </ul>
    );
};

export default UserBtns;
