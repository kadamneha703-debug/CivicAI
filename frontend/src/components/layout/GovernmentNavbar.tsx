import { Link, useNavigate } from "react-router-dom";

export default function GovernmentNavbar() {

    const navigate = useNavigate();

    const token = localStorage.getItem("token");

    function logout() {

        localStorage.removeItem("token");

        navigate("/login");

    }

    return (

        <nav className="border-b bg-white shadow">

            <div className="mx-auto flex max-w-7xl items-center gap-8 px-8 py-4">

                <Link to="/dashboard">

                    Dashboard

                </Link>

                <Link to="/report">

                    New Complaint

                </Link>

                <Link to="/track">

                    Track Complaint

                </Link>

                {

                    token ?

                    (

                        <button
                            onClick={logout}
                            className="text-red-600 font-semibold"
                        >

                            Logout

                        </button>

                    )

                    :

                    (

                        <Link to="/login">

                            Login

                        </Link>

                    )

                }

            </div>

        </nav>

    );

}