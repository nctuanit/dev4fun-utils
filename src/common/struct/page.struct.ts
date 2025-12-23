import { ApiProperty } from "@nestjs/swagger";
import { Exclude } from "class-transformer";
import { ObjectLiteral, SelectQueryBuilder } from "typeorm";
import { PageDto } from "../dto/page.dto";

export class Page<T extends ObjectLiteral> {
    constructor(dto: Partial<PageDto>, total: number) {
        this.page = dto.page;
        this.size = dto.size;
        this.search = dto.search;
        this.sort = dto.sort || {};
        this.total = total;
    }
    
    page?: number;
    size?: number;
    search?: string;
    sort?: Record<string, 'ASC' | 'DESC'>;

    @ApiProperty({
        description: 'The data',
        example: [],
    })
    data: T[];

    @ApiProperty({
        description: 'The total',
        example: 0,
    })
    total: number;

    @ApiProperty({
        description: 'The per page',
        example: 10,
    })
    perPage: number;

    @ApiProperty({
        description: 'The total pages',
        example: 0,
    })
    totalPages: number;

    @ApiProperty({
        description: 'The current page',
        example: 1,
    })
    currentPage: number;

    @ApiProperty({
        description: 'The has next page',
        example: false,
    })
    hasNextPage: boolean;

    @Exclude()
    queryBuilder: SelectQueryBuilder<T>;

    async execute(): Promise<this> {
        const [data, total] = await this.queryBuilder
        .skip(((this.page || 1) - 1) * (this.size || 10))
        .take(this.size || 10)
        .getManyAndCount();
        this.data = data;
        this.total = total;
        this.perPage = this.size || 10;
        this.totalPages = Math.ceil(this.total / this.perPage);
        this.currentPage = this.page || 1;
        this.hasNextPage = this.currentPage < this.totalPages;
        return this;
    }
}