import { ApiProperty } from "@nestjs/swagger";
import { Transform } from "class-transformer";
import { IsNumber, IsOptional, IsString, Max } from "class-validator";
import { Min } from "class-validator";



export class PageDto {
    @IsNumber()
    @Min(0)
    @ApiProperty({
        description: 'The page number',
        example: 1,
    })
    page: number;

    @IsNumber() 
    @Min(1)
    @Max(100)
    @ApiProperty({
        description: 'The page size',
        example: 10,
    })
    size: number;
    
    @IsString()
    @IsOptional()
    @ApiProperty({
        description: 'The search query',
        example: 'search',
    })
    @Transform(({ value }) => value ? value.toLowerCase() : null)
    search?: string;

    @IsString()
    @IsOptional()
    @ApiProperty({
        description: 'The sort order',
        example: 'createdAt:DESC',
    })
    @Transform(({ value }) => value ? value.split(',').reduce((acc, curr) => {
        let split = curr.split(':');
        if (split.length === 2) {
            acc[split[0]] = split[1] as 'ASC' | 'DESC';
        }
        return acc;
    }, {}) : null)
    sort?: Record<string, 'ASC' | 'DESC'> | null;
}