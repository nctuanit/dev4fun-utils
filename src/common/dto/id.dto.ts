import { ApiProperty } from "@nestjs/swagger";
import { Transform } from "class-transformer";
import { IsNumber } from "class-validator";
import { Min } from "class-validator";

export class IdDto {
    @IsNumber()
    @Min(0)
    @ApiProperty({
        description: 'The id',
        example: 1,
    })
    @Transform(({ value }) => Number(value))    
    id: number;
}