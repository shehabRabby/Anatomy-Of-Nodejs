import { resolve } from "node:dns";
import type { Req, Res } from "./types";
import { rejects } from "node:assert";

export function sendResponse<T>(
  res: Res,
  { message, data, error }: { message: string; data?: T; error?: boolean },
  status = 200,
) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(
    JSON.stringify({
      success: error ? false : true,
      message: message,
      data: error ? null : data,
    }),
  );
}

export const extractRequestInfo = async <T>(req: Req) => {
  const params = req.url?.split("/").filter(Boolean) ?? [];
  const body =
    req.method === "POST" || req.method === "PUT" || req.method === "PATCH"
      ? await parseBody<T>(req)
      : null;
  return {
    url: req.url ?? "/",
    method: req.method,
    params: params,
    body: body,
  };
};

export const parseBody = async <T>(req: Req): Promise<T | null> => {
  return new Promise((resolve, rejects) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });
    req.on("end", () => {
      try {
        resolve(JSON.parse(body));
      } catch (error) {
        rejects(new Error("Invalid Data"));
      }
    });
  });
};
