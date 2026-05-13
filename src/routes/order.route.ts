import { orderService } from "../service/order.service";
import type { Order, Req, Res } from "../types";
import { extractRequestInfo, sendResponse } from "../util";

export const orderRoute = async (req: Req, res: Res) => {
  const { params, method, body } =
    await extractRequestInfo<Omit<Order, "id">>(req);
  const orderId = params[1];
  try {
    if (method === "GET" && !orderId) {
      const orders = await orderService.get();
      sendResponse(
        res,
        { message: "Order Reterived Successfully", data: orders },
        200,
      );
      return;
    }

    if (method === "GET" && orderId) {
      const order = await orderService.getById(orderId);
      sendResponse(
        res,
        {
          message: order ? "Order Reterived Successfully" : "Order Not Found",
          data: order,
          error: order ? false : true,
        },
        order ? 200 : 404,
      );
      return;
    }

    if (method === "DELETE" && orderId) {
      const deleted = await orderService.delete(orderId);
      sendResponse(
        res,
        {
          message: deleted ? "Order deleted Successfully" : "Order Not Found",
          error: deleted ? false : true,
        },
        deleted ? 200 : 404,
      );
      return;
    }

    if (method === "POST" && body) {
      const newOrder = orderService.create(body);
      sendResponse(
        res,
        {
          message: "Order Created Successfully",
          data: newOrder,
        },
        201,
      );
      return;
    }

    if (method === "PUT" && body && orderId) {
      const updated = await orderService.update(orderId, body);
      sendResponse(
        res,
        {
          message: updated ? "Order deleted Successfully" : "",
          data: updated,
        },
        updated ? 201 : 404,
      );
      return;
    }

    sendResponse(res, { message: "Not Found " }, 405);
  } catch (error) {
    sendResponse(
      res,
      { message: error instanceof Error ? error.message : "Server Error" },
      500,
    );
  }
};
