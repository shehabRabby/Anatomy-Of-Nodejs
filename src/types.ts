import type { IncomingMessage, ServerResponse } from "http";

export type Res = ServerResponse;
export type Req = IncomingMessage;

export interface Order {
  id: string;
  food: string;
  customer: string;
  quantity: number;
  price: number;
}
