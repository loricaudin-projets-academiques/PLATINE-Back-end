import { PrismaClient } from '@prisma/client';
import { ApplicationService } from '@/api/services/stag-alternance/application.service';
import { CompanyService } from '@/api/services/stag-alternance/company.service';
import { DefenseService } from '@/api/services/stag-alternance/defense.service';
import { JobOfferService } from '@/api/services/stag-alternance/jobOffer.service';
import { JobService } from '@/api/services/stag-alternance/job.service';
import { SummaryService } from '@/api/services/stag-alternance/summary.service';
import { TutorService } from '@/api/services/stag-alternance/tutor.service';
import { UserDefenseService } from '@/api/services/stag-alternance/userDefense.service';
import { EncryptionService } from '@/utils/encryption/encryption.service';
import { DatabaseKeyProvider } from '@/utils/encryption/dbKey.service';

async function main() {
    const prisma = new PrismaClient();
    const keyProvider = new DatabaseKeyProvider();
    const encryptionService = new EncryptionService(keyProvider);
    
    try {
        // Create admin user first (needed for created_by and updated_by fields)
        const adminUser = await prisma.user.create({
            data: {
                identifier: "admin",
                password: "hashedPassword123",
                first_name: "Admin",
                last_name: "User",
                address: "123 Admin Street",
                phone_number: "0123456789",
                birth_date: new Date("1990-01-01"),
                id_group: "default-group",
                created_by_user_id: "self-reference",
                updated_by_user_id: "self-reference"
            }
        });

        // Update admin user's self-references
        await prisma.user.update({
            where: { id_user: adminUser.id_user },
            data: {
                created_by_user_id: adminUser.id_user,
                updated_by_user_id: adminUser.id_user
            }
        });

        // Create Role
        await prisma.role.create({
            data: {
                role_name: "ADMIN",
                created_by_user_id: adminUser.id_user,
                updated_by_user_id: adminUser.id_user
            }
        });

        // Create Access
        await prisma.access.create({
            data: {
                access_name: "FULL_ACCESS",
                description: "Full system access",
                created_by_user_id: adminUser.id_user,
                updated_by_user_id: adminUser.id_user
            }
        });

        // Create Group
        await prisma.group.create({
            data: {
                group_name: "DEFAULT_GROUP",
                class_id: "class-id",
                created_by_user_id: adminUser.id_user,
                updated_by_user_id: adminUser.id_user
            }
        });

        // Create Class
        await prisma.class.create({
            data: {
                class_name: "Class A",
                semester_id: "semester-id",
                created_by_user_id: adminUser.id_user,
                updated_by_user_id: adminUser.id_user
            }
        });

        // Create Semester
        await prisma.semester.create({
            data: {
                semester_number: "S1",
                academic_year: 2024,
                created_by_user_id: adminUser.id_user,
                updated_by_user_id: adminUser.id_user
            }
        });

        // Create Lesson
        await prisma.lesson.create({
            data: {
                room: "Room 101",
                start_date: new Date(),
                end_date: new Date(Date.now() + 3600000),
                teacher_id: adminUser.id_user,
                class_id: "class-id",
                module_id: "module-id",
                created_by_user_id: adminUser.id_user,
                updated_by_user_id: adminUser.id_user
            }
        });

        // Create Company
        const companyService = new CompanyService();
        await companyService.create({
            company_admin_id: adminUser.id_user,
            name: "Tech Corp",
            naf_code: "6201Z",
            address: "456 Tech Street",
            email: "contact@techcorp.com",
            phone: "0987654321",
            created_by_user_id: adminUser.id_user,
            updated_by_user_id: adminUser.id_user
        });

        // Create Job Offer
        const jobOfferService = new JobOfferService();
        await jobOfferService.create({
            company_id: "company-id",
            name: "Software Developer Intern",
            description: "Internship position for software development",
            address: "456 Tech Street",
            status: "ACTIVE",
            type: "internship",
            start_date: new Date(),
            end_date: new Date(Date.now() + 7776000000), // 90 days
            tags: ["javascript", "react"],
            created_by_user_id: adminUser.id_user,
            updated_by_user_id: adminUser.id_user
        });

        // Create remaining entities...
        // (Adding all entities following the same pattern)

        console.log('Database seeded successfully');
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    } finally {
        await prisma.$disconnect();
    }
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    });