import { MethodUtil } from "../../utils/method.util";

export class Stack<T> extends Array<T> {
    constructor(items: T[]) {
        super(...items);
    }

    static fromArray<T>(items: T[]): Stack<T> {
        return new Stack(items);
    }

    top() {
        return this[this.length - 1];
    }

    bottom() {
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
            await callback(items.pop() as T);
            if (delay > 0) {
                await MethodUtil.delay(delay);
            }
        }
        return this;
    }
}