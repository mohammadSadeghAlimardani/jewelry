import "./User.css";
import Navbar from "../../components/Navbar/Navbar";
import { useContext } from "react";
import { AppContext } from "../../App";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const User = () => {
    const { user, setUser } = useContext(AppContext);

    const navigate = useNavigate();

    const logoutUser = () => {
        setUser(null);
        toast.success("you logged out successfully");
        navigate("/");
    };

    return (
        <>
            <Navbar />
            <div className="user">
                <section className="section-center user-center">
                    <div className="row-info">
                        <h2>name :</h2>
                        <span>{user?.name}</span>
                    </div>
                    <div className="row-info">
                        <h2>lastname :</h2>
                        <span>{user?.lastname}</span>
                    </div>
                    <div className="row-info">
                        <h2>email :</h2>
                        <span>{user?.email}</span>
                    </div>
                    <button className="btn btn-main" onClick={logoutUser}>
                        logout
                    </button>
                </section>
            </div>
        </>
    );
};

export default User;
