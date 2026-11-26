import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdateOrderCustomerData1795519102128 implements MigrationInterface {
    name = 'UpdateOrderCustomerData1795519102128'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "orders" DROP COLUMN "customerId"`);
        await queryRunner.query(`ALTER TABLE "orders" ADD "customerName" character varying(100) NOT NULL`);
        await queryRunner.query(`ALTER TABLE "orders" ADD "customerPhone" character varying(20) NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "orders" DROP COLUMN "customerPhone"`);
        await queryRunner.query(`ALTER TABLE "orders" DROP COLUMN "customerName"`);
        await queryRunner.query(`ALTER TABLE "orders" ADD "customerId" uuid NOT NULL`);
    }

}
