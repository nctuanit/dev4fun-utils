import { hash, verify } from "argon2";

export class StringUtil {
    static hashValue(value: string, salt: number = 16): Promise<string> {
        return hash(value, { salt: Buffer.from(salt.toString()) });
    }

    static verifyHash(value: string, hash: string): Promise<boolean> {
        return verify(hash, value);
    }

    static randomString(length: number = 10): string {
        return Math.random().toString(36).substring(2, 2 + length);
    }
}