import { CallHandler, ClassSerializerInterceptor, ExecutionContext } from "@nestjs/common";
import {  Reflector } from "@nestjs/core";
import { Observable } from "rxjs";

export class TFInterceptor extends ClassSerializerInterceptor {
    constructor(protected readonly reflector: Reflector) {
        super(reflector);
    }

    intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
        return super.intercept(context, next);
    }
}