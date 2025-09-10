// routes.jsx
import React from "react"
const routes = [
  { path: "/site", key: "site", name: "site", component: React.lazy(() => import("./views/site")) },
  { path: "/device", key: "device", name: "device", component: React.lazy(() => import("./views/device")) },
  { path: "/project", key: "project", name: "project", component: React.lazy(() => import("./views/project")) },
  { path: "/smart-traffic", key: "smart-traffic", name: "smart-traffic", component: React.lazy(() => import("./views/smart-traffic")) },
  { path: "/smart-ccoc", key: "smart-ccoc", name: "smart-ccoc", component: React.lazy(() => import("./views/smart-ccoc")) },
  { path: "/history-offline", key: "history-offline", name: "history-offline", component: React.lazy(() => import("./views/history-offline")) },
  { path: "/permission", key: "permission", name: "permission", component: React.lazy(() => import("./views/permission")) },
  { path: "/user", key: "user", name: "user", component: React.lazy(() => import("./views/user")) },
  { path: "/", key: "home", name: "home", exact: true, component: React.lazy(() => import("./views/smart-ccoc")) },

]
export default routes
