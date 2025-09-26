import { Router } from "express";

import { usersRoutes } from "./users-routes";
import { uploadsRoutes } from "./uploads-routes";
import { refundsRoutes } from "./refunds-routes";
import { sessionsRoutes } from "./sessions-routes";
import { ensureAuthenticated } from "@/middlewares/ensure-authenticated"

const routes = Router()

//rotas públicas
routes.use("/users", usersRoutes)
routes.use("/sessions", sessionsRoutes)

//rotas privadas
routes.use(ensureAuthenticated)
routes.use("/refunds", refundsRoutes)
routes.use("/uploads", uploadsRoutes)

export { routes }