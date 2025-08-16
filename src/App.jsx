import { Routes, Route, Navigate } from "react-router-dom";
// import LogingPage from "./page/LoginPage";
// import SignPage from "./page/SignUpPage";
import Dashboard from "./page/Dashboard";
// import RoutPage from "./security/RoutPage";
// import NetworkReload from "./security/NetworkReload";

function App() {
  return (
    <div className="app">
      <Dashboard />
    </div>

    // <div className="app">
    //   <NetworkReload />
    //   <Routes>
    //     <Route path="/" element={<Navigate to="/login" replace />} />
    //     <Route path="/login" element={<LogingPage />} />
    //     <Route path="/signup" element={<SignPage />} />

    //     {/* Protected */}
    //     <Route element={<RoutPage />}>
    //       <Route path="/dashboard" element={<Dashboard />} />
    //     </Route>

    //     <Route
    //       path="*"
    //       element={<div style={{ padding: 24 }}>Not Found</div>}
    //     />
    //   </Routes>
    // </div>
  );
}

export default App;
