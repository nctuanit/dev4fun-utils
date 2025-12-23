import { Column, CreateDateColumn, DeleteDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { IsNumber, IsPositive, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';

export abstract class BaseTypeormEntity {
    @PrimaryGeneratedColumn()
    @IsNumber()
    @Min(0)
    @ApiProperty({
        description: 'The id of the entity',
        example: 1,
    })
    readonly id: number;

    @CreateDateColumn({ type: 'timestamp' })
    @ApiProperty({
        description: 'The creation date of the entity',
        example: Date.now(),
        type: Number,
    })
    @Transform(({ value }) => value ? new Date(value).getTime() : null)
    readonly createdAt: number;

    @UpdateDateColumn({ type: 'timestamp' })
    @ApiProperty({
        description: 'The update date of the entity',
        example: Date.now(),
        type: Number,
    })
    @Transform(({ value }) => value ? new Date(value).getTime() : null)
    readonly updatedAt: number;

    @DeleteDateColumn({ type: 'timestamp' })
    @ApiProperty({
        description: 'The deletion date of the entity',
        example: Date.now(),
        type: Number,
    })
    @Transform(({ value }) => value ? new Date(value).getTime() : null)
    readonly deletedAt?: number;

    static IsEntity() {
        return true;
    }

    constructor(data?: Partial<BaseTypeormEntity>) {
        if (data) {
            Object.assign(this, data);
        }
    }

    addJson(data: Partial<this>) {
        Object.assign(this, data);
    }
}