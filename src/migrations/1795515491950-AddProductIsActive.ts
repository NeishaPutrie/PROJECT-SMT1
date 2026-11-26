import { MigrationInterface, QueryRunner } from "typeorm";

export class AddProductIsActive1795515491950 implements MigrationInterface {
    name = 'AddProductIsActive1795515491950'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "products" ADD "isActive" boolean NOT NULL DEFAULT true`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "products" DROP COLUMN "isActive"`);
    }

}
