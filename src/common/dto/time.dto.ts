import { ApiProperty } from "@nestjs/swagger";
import { Transform } from "class-transformer";
import { IsDate, IsOptional } from "class-validator";

export class TimeDto {
    @IsDate()
    @IsOptional()
    @ApiProperty({
        description: 'The start date',
        example: Date.now(),
        type: Number,
    })
    @Transform(({ value }) => value ? new Date(Number(value)) : null)
    startDate?: Date | null;

    @IsDate()
    @IsOptional()
    @ApiProperty({
        description: 'The end date',
        example: Date.now(),
        type: Number,
    })
    @Transform(({ value }) => value ? new Date(Number(value)) : null)
    endDate?: Date | null; 
}