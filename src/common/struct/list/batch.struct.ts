import { MethodUtil } from "../../utils/method.util";

export class Batch<T> extends Array<T> {
    private size: number;
    constructor(items: T[], size: number = 10) {
        super(...items);
        this.size = size;
    }

    static fromArray<T>(items: T[], size: number = 10): Batch<T> {
        return new Batch(items, size);
    }

    private chunk(): T[][] {
        return this.reduce((acc, item, index) => {
            const chunkIndex = Math.floor(index / this.size);
            if (!acc[chunkIndex]) {
                acc[chunkIndex] = [];
            }
            acc[chunkIndex].push(item);
            return acc;
        }, [] as T[][]);
    }

    async runAsync(callback: (item: T[],index: number) => Promise<void>,runParallel: boolean = false,delay: number = 0): Promise<this> {
        const chunks = this.chunk();
        if (runParallel) {
            await Promise.all(chunks.map(async (chunk,index) => callback(chunk,index)));
        } else {
            for (const [index,chunk] of chunks.entries()) {
                await callback(chunk,index);
                if (delay > 0) {
                    await MethodUtil.delay(delay);
                }
            }
        }
        return this;
    }
}