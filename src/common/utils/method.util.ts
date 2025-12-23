import { exec } from "child_process";

export class MethodUtil {
    static delay(ms: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    static executeWithTimeout<T>(promise: Promise<T>, timeout: number): Promise<T> {    
        return Promise.race<T>([
            promise,
            new Promise<T>((_, reject) => setTimeout(() => reject(new Error('Timeout')), timeout)),
        ]);
    }

    static executeWithRetry<T>(promise: Promise<T>, retries: number, delay: number): Promise<T> {
        return promise.catch(async (error) => {
            if (retries > 0) {
                await this.delay(delay);
                return this.executeWithRetry(promise, retries - 1, delay);
            }
            throw error;
        });
    }

    static cmdExecute(command: string): Promise<string> {
        return new Promise((resolve, reject) => {
            exec(command, (error, stdout, stderr) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(stdout);
                }
            });
        });
    }
}