import { HttpException } from "@nestjs/common";

export class BaseException extends HttpException {
    constructor(message: string, statusCode: number, code: string) {
        super(message, statusCode);
        this.code = code;
    }
    code: string;
    static NOT_FOUND = new BaseException('Not found', 404, 'NOT_FOUND');
    static BAD_REQUEST = new BaseException('Bad request', 400, 'BAD_REQUEST');
    static UNAUTHORIZED = new BaseException('Unauthorized', 401, 'UNAUTHORIZED');
    static FORBIDDEN = new BaseException('Forbidden', 403, 'FORBIDDEN');
    static INTERNAL_SERVER_ERROR = new BaseException('Internal server error', 500, 'INTERNAL_SERVER_ERROR');
    static SERVICE_UNAVAILABLE = new BaseException('Service unavailable', 503, 'SERVICE_UNAVAILABLE');
    static GATEWAY_TIMEOUT = new BaseException('Gateway timeout', 504, 'GATEWAY_TIMEOUT');
    static PRECONDITION_FAILED = new BaseException('Precondition failed', 412, 'PRECONDITION_FAILED');
    static PAYLOAD_TOO_LARGE = new BaseException('Payload too large', 413, 'PAYLOAD_TOO_LARGE');
    static UNPROCESSABLE_ENTITY = new BaseException('Unprocessable entity', 422, 'UNPROCESSABLE_ENTITY');
    static TOO_MANY_REQUESTS = new BaseException('Too many requests', 429, 'TOO_MANY_REQUESTS');
}