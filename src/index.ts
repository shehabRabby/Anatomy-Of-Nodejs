import { createServer } from "http";
import { sendResponse } from "./util";
import { orderRoute } from "./routes/order.route";
import type { Req } from "./types";

const server = createServer(async (req, res) => {
  const url = req.url ?? "/";

  if (url === "/") {
    sendResponse(res, { message: "Welcome to our foodi server" }, 200);
    return
  }

    if (url.startsWith("/order")) {
    await orderRoute(req as Req,res)
    return
  }

   sendResponse(res, { message: "Not Found 404" }, 404);
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
