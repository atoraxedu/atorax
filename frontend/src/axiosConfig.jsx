import axios from "axios";

axios.defaults.withCredentials = true;

axios.interceptors.request.use(
    (config) => {
        const adminToken = localStorage.getItem("adminToken");
        const bdaToken = localStorage.getItem("bdaToken");
        const operationToken = localStorage.getItem("operationToken");
        const advOperationToken = localStorage.getItem("advOperationToken");
        const advTeamToken = localStorage.getItem("advTeamToken");
        const token = localStorage.getItem("token");

        const currentPath = window.location.pathname.toLowerCase();
        const isLoginPath = currentPath.includes("login");

        // Pass x-admin-token only when authenticated and not on a public login page
        if (adminToken && !isLoginPath) {
            config.headers["x-admin-token"] = adminToken;
        }

        // Path groups based on App.jsx routes
        const bdaPaths = ["/home", "/fullpaid", "/default", "/booked", "/onboarding", "/adduser", "/teamdetail", "/bdarevenuesheet", "/reference", "/companyleads", "/addteam", "/assigntarget", "/leaderboard"];
        const opPaths = ["/operationdashboard", "/fullpayment", "/bookedpayment", "/defaultpayment", "/operationrevenuesheet"];
        const advOpPaths = ["/advoperationdashboard", "/advfullpayment", "/advbookedpayment", "/advdefaultpayment", "/advoperationrevenuesheet"];
        const isAdminSection = currentPath.includes("admin") || currentPath.includes("create") || currentPath.startsWith("/advbooked") || currentPath.startsWith("/advfullpaid") || currentPath.startsWith("/advdefault") || currentPath.startsWith("/bookedlist") || currentPath.startsWith("/defaultlist") || currentPath.startsWith("/fullpaidlist") || currentPath.startsWith("/allteamdetail") || currentPath.startsWith("/advteamdetail");

        // Only apply default tokens if no Authorization header is already set (skip on login pages)
        if (!config.headers.Authorization && !isLoginPath) {
            if (isAdminSection && adminToken) {
                config.headers.Authorization = adminToken.startsWith("Bearer ") ? adminToken : `Bearer ${adminToken}`;
            } else if ((bdaPaths.includes(currentPath) || currentPath.includes("bda")) && bdaToken) {
                config.headers.Authorization = bdaToken.startsWith("Bearer ") ? bdaToken : `Bearer ${bdaToken}`;
            } else if (currentPath.includes("advteam") && advTeamToken) {
                config.headers.Authorization = advTeamToken.startsWith("Bearer ") ? advTeamToken : `Bearer ${advTeamToken}`;
            } else if ((advOpPaths.includes(currentPath) || currentPath.includes("advoperation")) && advOperationToken) {
                config.headers.Authorization = advOperationToken.startsWith("Bearer ") ? advOperationToken : `Bearer ${advOperationToken}`;
            } else if ((opPaths.includes(currentPath) || currentPath.includes("operation")) && operationToken) {
                config.headers.Authorization = operationToken.startsWith("Bearer ") ? operationToken : `Bearer ${operationToken}`;
            } else if (token) {
                config.headers.Authorization = token.startsWith("Bearer ") ? token : `Bearer ${token}`;
            } else if (adminToken) {
                config.headers.Authorization = adminToken.startsWith("Bearer ") ? adminToken : `Bearer ${adminToken}`;
            }
        }

        return config;
    },
    (error) => Promise.reject(error)
);

axios.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            const currentPath = window.location.pathname.toLowerCase();
            if (!currentPath.includes("login") && !currentPath.includes("loginadmin") && !currentPath.includes("/marketing/login")) {
                // Clear ALL tokens
                const keysToRemove = [
                    "token", "userEmail", "userId", "adminToken",
                    "bdaToken", "operationToken", "advOperationToken",
                    "advTeamToken", "advTeamId", "advTeamName", "advTeamSessionStartTime",
                    "atdToken", "atdUser"
                ];
                keysToRemove.forEach(key => localStorage.removeItem(key));

                // Redirect based on path
                if (currentPath.includes("admin")) {
                    window.location.href = "/AdminLogin";
                } else if (currentPath.includes("advteam")) {
                    window.location.href = "/AdvTeamLogin";
                } else if (currentPath.includes("advoperation")) {
                    window.location.href = "/AdvOperationLogin";
                } else if (currentPath.includes("bda") || currentPath.startsWith("/home") || currentPath.startsWith("/booked")) {
                    window.location.href = "/TeamLogin";
                } else if (currentPath.includes("operation")) {
                    window.location.href = "/OperationLogin";
                } else if (currentPath.includes("attendance")) {
                    window.location.href = "/attendance";
                } else {
                    window.location.href = "/login";
                }
            }
        }
        return Promise.reject(error);
    }
);

export default axios;
