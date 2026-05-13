import type { IncomingMessage, ServerResponse } from "http";
import data from "../db/data.json" with { type: "json" };

export type Method = "GET" | "POST" | "DELETE" | "PUT" | "PATCH";
export type Res = ServerResponse;
export type Req = IncomingMessage & {
  method: Method;
};

// export interface Order {
//   id: string;
//   food: string;
//   customer: string;
//   quantity: number;
//   price: number;
// }

export type Order = (typeof data)[number];
