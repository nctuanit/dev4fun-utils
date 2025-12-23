import { MethodUtil } from "../../utils/method.util";
import { Batch } from "./batch.struct";

export class Queue<T> extends Array<T> {
    constructor(items: T[]) {
        super(...items);
    }

    static fromArray<T>(items: T[]): Queue<T> {
        return new Queue(items);
    }

    enqueue(item: T) {
        this.push(item);
    }

    dequeue() {
        return this.shift();
    }

    peek() {
        return this[0];
    }

    isEmpty() {
        return this.length === 0;
    }

    size() {
        return this.length;
    }

    async runAsync(callback: (item: T) => Promise<void>,delay: number = 0) {
        const items = [...this];
        while (items.length > 0) {
            await callback(items.shift() as T);
            if (delay > 0) {
                await MethodUtil.delay(delay);  
            }
        }
        return this;
    }
    
    
}