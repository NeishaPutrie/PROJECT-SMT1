
import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateCategoriesAndProductCategory1795511496030
  implements MigrationInterface {

  name = 'CreateCategoriesAndProductCategory1795511496030';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "categories" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "name" character varying(100) NOT NULL,
        "description" character varying(500),
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "UQ_8b0be371d28245da6e4f4b61878"
          UNIQUE ("name"),
        CONSTRAINT "PK_24dbc6126a28ff948da33e97d3b"
          PRIMARY KEY ("id")
      )
    `);

    await queryRunner.query(`
      ALTER TABLE "products"
      DROP COLUMN "category"
    `);

    await queryRunner.query(`
      ALTER TABLE "products"
      ADD "category_id" uuid
    `);

    await queryRunner.query(`
      ALTER TABLE "products"
      ADD CONSTRAINT "FK_9a5f6868c96e0069e699f33e124"
      FOREIGN KEY ("category_id")
      REFERENCES "categories"("id")
      ON DELETE NO ACTION
      ON UPDATE NO ACTION
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "products"
      DROP CONSTRAINT "FK_9a5f6868c96e0069e699f33e124"
    `);

    await queryRunner.query(`
      ALTER TABLE "products"
      DROP COLUMN "category_id"
    `);

    await queryRunner.query(`
      ALTER TABLE "products"
      ADD "category" character varying(50) NOT NULL
    `);

    await queryRunner.query(`
      DROP TABLE "categories"
    `);
  }
}
