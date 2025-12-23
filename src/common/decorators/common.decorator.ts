import { BaseException } from "../base/base.exception";
import { MethodUtil } from "../utils/method.util";
import 'reflect-metadata';
export function Retry(retries: number = 3, delay: number = 1000): MethodDecorator {
    return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        const originalMethod = descriptor.value;
        descriptor.value = async function (...args: any[]) {
            let lastError: Error | null = null;
            for (let i = 0; i < retries; i++) {
                try {
                    return originalMethod.apply(this, args);
                } catch (error) {
                    lastError = error as Error;
                    if(target['logger'] && target['logger'].error) {
                        target['logger'].error(`Error in ${propertyKey}: ${error.message} on attempt ${i + 1} of ${retries}`);
                    }
                    if(delay > 0) {
                        await MethodUtil.delay(delay);
                    }
                }
            }
            throw lastError;
        };
    };
}

export function Timeout(timeout: number = 10000): MethodDecorator {
    return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        const originalMethod = descriptor.value;
        descriptor.value = async function (...args: any[]) {
            return await MethodUtil.executeWithTimeout(originalMethod.apply(this, args), timeout);
        };
    };
}

export function Cache(ttl: number = 60000): MethodDecorator {
    return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        const cache = new Map<string, any>();
        descriptor.value = async function (...args: any[]) {
            const key = JSON.stringify(args);
            if (cache.has(key)) {
                return cache.get(key);
            }
            const result = await descriptor.value.apply(this, args);
            cache.set(key, result);
            if (ttl > 0) {
                setTimeout(() => {
                    cache.delete(key);
                }, ttl);
            }
            return result;
        };
    };
}   
export function Watch() {
    return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        const originalMethod = descriptor.value;
        descriptor.value = async function (...args: any[]) {
            const result = await originalMethod.apply(this, args);
            if(target['logger'] && target['logger'].info) {
                target['logger'].info(`${propertyKey} called with args: ${JSON.stringify(args)} and result: ${JSON.stringify(result)}`);
            }
            return result;
        };
    };
}

export function NonNull(target: any, propertyKey: string | symbol, index: number): void {
    // define metadata for the parameter
    Reflect.defineMetadata('nonNull', {
        index: index,
        type: 'nonNull',
    }, target, propertyKey);
}

export function Validate(): MethodDecorator {
    return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        const originalMethod = descriptor.value;
        descriptor.value = async function (...args: any[]) {
            const result = await originalMethod.apply(this, args);
            const nonNulls = Reflect.getMetadata('nonNull', target, propertyKey) as { index: number, type: string }[];
            for (const nonNull of nonNulls) {
                if(result[nonNull.index] === null || result[nonNull.index] === undefined) {
                    throw new Error('Parameter is null or undefined of type ' + nonNull.type + ' at index ' + nonNull.index);
                }
            }
            return result;
        };
    };
}
