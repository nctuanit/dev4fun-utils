export class NumberUtil {
    static nextInt(min: number = 0, max: number = 100): number {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    static nextFloat(min: number = 0, max: number = 1): number {
        return Math.random() * (max - min) + min;
    }

    static formatVND(amount: number): string {
        return amount.toLocaleString('vi-VN').replaceAll(/\./g, ',').replace('đ', '');
    }
}