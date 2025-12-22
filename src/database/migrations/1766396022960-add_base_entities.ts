import { MigrationInterface, QueryRunner } from "typeorm";

export class AddBaseEntities1766396022960 implements MigrationInterface {
    name = 'AddBaseEntities1766396022960'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "bio"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" ADD "bio" character varying`);
    }

}
