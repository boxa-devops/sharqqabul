import { Toaster } from "react-hot-toast";
import AppRoutes from "./routes/index.jsx";

export default function App() {
    return (
        <>
            <AppRoutes />
            <Toaster
                position="top-right"
                toastOptions={{
                    style: { borderRadius: "10px", background: "#0f172a", color: "#fff", fontSize: 14 },
                }}
            />
        </>
    );
}
