import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import Login from "./components/pages/Login.jsx";
import Otp from "./components/pages/OTP.jsx";
import Register from "./components/pages/Register.jsx";
import Home from "./components/pages/Home.jsx";

function App() {

    return (

        <BrowserRouter>

            <Routes>

                <Route
                    path="/"
                    element={<Navigate to="/login" replace />}
                />

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/otp"
                    element={<Otp />}
                />

                <Route
                    path="/register"
                    element={<Register />}
                />

                <Route
                    path="/home"
                    element={<Home />}
                />

            </Routes>

        </BrowserRouter>

    );

}

export default App;