import path from "path";
import fs from "fs/promises";
import type { Order } from "../types";

const DB_PATH = path.join(process.cwd(), "db", "data.json");

class OrderService {
  private async readData(): Promise<Order[]> {
    try {
      const data = await fs.readFile(DB_PATH, "utf-8");
      return JSON.parse(data);
    } catch (error) {
      return [];
    }
  }

  private async writeData(data: Order[]) {
    await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2));
  }

  //CURD OPERATION

  //GET
  async get() {
    const data = await this.readData();
    return data;
  }

  //GET BY ID
  async getById(id: string) {
    const data = await this.readData();
    return data.find((order) => order.id === id) || null;
  }

  //CREATE
  async create(order: Omit<Order, "id">) {
    const data = await this.readData();

    const newOrder = {
      ...order,
      id: String(Math.floor(Math.random() * 100)),
    };

    data.push(newOrder);
    await this.writeData(data);
  }

  //UPDATE


}

const orderService = new OrderService();

// await orderService.create({
//   food: "Pizza",
//   customer: "kami",
//   quantity: 4,
//   price: 5000,
// });

console.log(await orderService.getById("23"))
