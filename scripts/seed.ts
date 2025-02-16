import { JobOfferService } from "@/api/services/stag-alternance/jobOffer.service";
import { ApplicationService } from "@/api/services/stag-alternance/application.service";
import { CompanyService } from "@/api/services/stag-alternance/company.service";
import { DefenseService } from "@/api/services/stag-alternance/defense.service";
import { JobService } from "@/api/services/stag-alternance/job.service";
import { SummaryService } from "@/api/services/stag-alternance/summary.service";
import { TutorService } from "@/api/services/stag-alternance/tutor.service";
import { UserDefenseService } from "@/api/services/stag-alternance/userDefense.service";
import { EncryptionService } from "@/utils/encryption/encryption.service";
import prisma from "@/libs/prisma";
import logger from "@/utils/logger";
import { Company, Defense_user_type, LessonType, Offer_type, Prisma, RoomType, status } from "@prisma/client";
import { DatabaseKeyProvider } from "@/utils/encryption/dbKey.service";
import { CandidateInfoService } from "@/api/services/stag-alternance/candidate.service";
import { DefenseRangeService } from "@/api/services/stag-alternance/defenseRange.service";
import { RoleService } from "@/api/services/user/role.service";
import { connect } from "http2";
import fs from 'fs';
import { AuthService } from "@/api/services/auth/auth.service";
import bcrypt from "bcrypt"

const mockReq = {
    user: {
        id_user: "admin_user_id" // Replace with the actual admin user ID
    }
} as Partial<Request> as Request;

async function seed() {
    const keyProvider = new DatabaseKeyProvider();
    const encryptionService = new EncryptionService(keyProvider);

    // Initialize all services
    const applicationService = new ApplicationService(encryptionService);
    const companyService = new CompanyService();
    const jobOfferService = new JobOfferService();
    const tutorService = new TutorService();
    const jobService = new JobService();
    const candidateInfoService = new CandidateInfoService();
    const defenseService = new DefenseService(new DefenseRangeService);
    const userDefenseService = new UserDefenseService();
    const summaryService = new SummaryService();
    const roleService = new RoleService();
    const authService = new AuthService();



    try {
        logger.info("Starting seed process...");

        // Create initial admin user
        logger.info("Creating admin user...");
        // const adminUser = await prisma.user.create({
        //     data: {
        //         identifier: "admin.user",
        //         password: "$2b$10$uvDN2jWh5MPAEzA/dUkQJOdNpkkFrINg/8PSlexj9LVvtqs4LYZqC",
        //         first_name: "Admin",
        //         last_name: "User",
        //         address: "123 Admin Street",
        //         phone_number: "0123456789",
        //         birth_date: new Date("1990-01-01"),
        //         univ_email: "admin@university.com",
        //     }
        // });


        await authService.Register({
            identifier: "admin.user",
            password: "securePassword123$",
            first_name: "Admin",
            last_name: "User",
            address: "123 Admin Street",
            phone_number: "0123456789",
            birth_date: new Date("1990-01-01"),
            univ_email: "admin@university.com",
        } as Prisma.UserUncheckedCreateInput);

        const adminUser = await prisma.user.findFirst({
            where: { identifier: "admin.user" }
        });

        if (!adminUser) {
            throw new Error("Failed to create admin user")
        }
        
        //Create role
        logger.info("Creating teacher role...");
        const roleStudent = await prisma.role.create({
            data: {
                role_name: "Student",
                created_by: {
                    connect: {id_user: adminUser.id_user}
                }
            }
        });

        logger.info("Creating teacher role...");
        const roleTeacher = await prisma.role.create({
            data: {
                role_name: "Teacher",
                created_by: {
                    connect: {id_user: adminUser.id_user}
                }
            }
        });

        logger.info("Creating schedule admin role...");
        const roleSchedAdmin = await prisma.role.create({
            data: {
                role_name: "Schedule_Admin",
                created_by: {
                    connect: {id_user: adminUser.id_user}
                }
            }
        });

        //#region Create semester
        logger.info("Creating semester...");
        const semester1 = await prisma.semester.create({
            data: {
                semester_number: "1",
                academic_year: 2024,
                created_by: {
                    connect: { id_user: adminUser.id_user }
                },
                updated_by: {
                    connect: { id_user: adminUser.id_user }
                }
            }
        });

        logger.info("Creating semester 2...");
        const semester2 = await prisma.semester.create({
            data: {
                semester_number: "2",
                academic_year: 2024,
                created_by: {
                    connect: { id_user: adminUser.id_user }
                },
                updated_by: {
                    connect: { id_user: adminUser.id_user }
                }
            }
        });

        logger.info("Creating semester...");
        const semester3 = await prisma.semester.create({
            data: {
                semester_number: "3",
                academic_year: 2024,
                created_by: {
                    connect: { id_user: adminUser.id_user }
                },
                updated_by: {
                    connect: { id_user: adminUser.id_user }
                }
            }
        });

        logger.info("Creating semester 4...");
        const semester4 = await prisma.semester.create({
            data: {
                semester_number: "4",
                academic_year: 2024,
                created_by: {
                    connect: { id_user: adminUser.id_user }
                },
                updated_by: {
                    connect: { id_user: adminUser.id_user }
                }
            }
        });

        logger.info("Creating semester 5...");
        const semester5 = await prisma.semester.create({
            data: {
                semester_number: "5",
                academic_year: 2024,
                created_by: {
                    connect: { id_user: adminUser.id_user }
                },
                updated_by: {
                    connect: { id_user: adminUser.id_user }
                }
            }
        });

        logger.info("Creating semester 6...");
        const semester6 = await prisma.semester.create({
            data: {
                semester_number: "6",
                academic_year: 2024,
                created_by: {
                    connect: { id_user: adminUser.id_user }
                },
                updated_by: {
                    connect: { id_user: adminUser.id_user }
                }
            }
        });

        //#endregion

        // Create group
        logger.info("Creating group...");
        const defaultGroup = await prisma.group.create({
            data: {
                group_name: "Default Group",
                semester: {
                    connect: { id_semester: semester1.id_semester }
                },
                created_by: {
                    connect: { id_user: adminUser.id_user }
                },
                updated_by: {
                    connect: { id_user: adminUser.id_user }
                }
            }
        });

        // Update admin with correct group and self-references
        await prisma.user.update({
            where: { id_user: adminUser.id_user },
            data: {
                id_group: defaultGroup.id_group,
            }
        });

        // Create regular user (future tutor)
        logger.info("Creating regular user...");
        // const regularUser = await prisma.user.create({
        //     data: {
        //         identifier: "regular.user",
        //         password: "hashed_password_here",
        //         first_name: "Regular",
        //         last_name: "User",
        //         address: "456 User Street",
        //         phone_number: "9876543210",
        //         birth_date: new Date("1995-05-15"),
        //         id_group: defaultGroup.id_group,
        //         univ_email: "user@university.com",
        //     }
        // });

        await authService.Register({
            identifier: "regular.user",
            password: "securePassword123$",
            first_name: "Regular",
            last_name: "User",
            address: "456 User Street",
            phone_number: "9876543210",
            birth_date: new Date("1995-05-15"),
            id_group: defaultGroup.id_group,
            univ_email: "user@university.com"
        } as Prisma.UserUncheckedCreateInput)
        


        const regularUser = await prisma.user.findFirst({
            where: { identifier: "regular.user" }
        });

        if (!regularUser) throw new Error("No regular user")

        // Create student user
        logger.info("Creating student user...");
        // const studentUser = await prisma.user.create({
        //     data: {
        //         identifier: "student.user",
        //         password: "hashed_password_here",
        //         first_name: "Student",
        //         last_name: "User",
        //         address: "789 Student Street",
        //         phone_number: "5555555555",
        //         birth_date: new Date("2000-09-20"),
        //         id_group: defaultGroup.id_group,
        //         univ_email: "student@university.com",
        //         legal_guardian_phone: "1234567890",
        //         legal_guardian_firstname: "Parent",
        //         legal_guardian_lastname: "Guardian",
        //     }
        // });

        await authService.Register({
            identifier: "student.user",
            password: "securePassword123$",
            first_name: "Student",
            last_name: "User",
            address: "789 Student Street",
            phone_number: "5555555555",
            birth_date: new Date("2000-09-20"),
            id_group: defaultGroup.id_group,
            univ_email: "student@university.com",
            legal_guardian_phone: "1234567890",
            legal_guardian_firstname: "Parent",
            legal_guardian_lastname: "Guardian",
        } as Prisma.UserUncheckedCreateInput )

        const studentUser = await prisma.user.findFirst({
            where: { identifier: "student.user" }
        });
        if (!studentUser) throw new Error("No student user")

        // Create a company
        logger.info("Creating company...");
        const companyData: Prisma.CompanyUncheckedCreateInput = {
            company_admin_id: adminUser.id_user,
            name: "Tech Solutions Inc.",
            naf_code: "6201Z",
            address: "123 Tech Street",
            created_by_user_id: adminUser.id_user,
            updated_by_user_id: adminUser.id_user,
        };
        await companyService.create(companyData);

        const company = await prisma.company.findFirst({
            where: { company_admin_id: adminUser.id_user }
        });
        if (!company) throw new Error("Company not found");

        const contact: Prisma.ContactUncheckedCreateInput = {
            company_id: company.id_company,
            name: "Mec cool",
            email: "contact@contact.com",
            phone: "0690909090",
            status: "CTO"
        }

        const contactCreated = await prisma.contact.create({
            data: contact
        })
        if (!contactCreated) throw new Error("Contact not found")

        // Create a job offer
        logger.info("Creating job offer...");
        const jobOfferData: Prisma.Job_offerUncheckedCreateInput = {
            company_id: company.id_company,
            name: "Full Stack Developer Intern",
            description: "Looking for a passionate developer intern",
            address: "123 Tech Street",
            status: "open", // Utilisez "open" au lieu de status.pending
            type: "internship", // Utilisez "internship" au lieu de Offer_type.internship
            start_date: new Date("2024-09-01"),
            end_date: new Date("2025-08-31"),
            tags: ["javascript", "react", "node"],
            created_by_user_id: adminUser.id_user,
            updated_by_user_id: adminUser.id_user
        };

        await jobOfferService.create(jobOfferData);

        const jobOffer = await prisma.job_offer.findFirst({
            where: { company_id: company.id_company }
        });
        if (!jobOffer) throw new Error("Job offer not found");


        // Create a tutor
        logger.info("Creating tutor...");
        const tutorData = {
            user_id: regularUser.id_user,
            location_preferences: ["Paris", "Lyon"],
            max_students_preference: 3,
            created_by_user_id: adminUser.id_user,
            updated_by_user_id: adminUser.id_user
        };
        await tutorService.create(tutorData);

        const tutor = await prisma.tutor.findFirst({
            where: { user_id: regularUser.id_user }
        });
        if (!tutor) throw new Error("Tutor not found");

        // Create a job
        logger.info("Creating job...");
        const jobData = {
            user_id: studentUser.id_user,
            company_id: company.id_company,
            job_offer_id: jobOffer.id_job_offer,
            tutor_id: tutor.id_tutor,
            start_date: new Date("2024-09-01"),
            end_date: new Date("2025-08-31"),
            created_by_user_id: adminUser.id_user,
            updated_by_user_id: adminUser.id_user,
            description: "Full Stack Developer Intern"
        };
        await jobService.createJob(jobData);

        const job = await prisma.job.findFirst({
            where: { user_id: studentUser.id_user }
        });
        if (!job) throw new Error("Job not found");

        // Create candidate info
        logger.info("Creating candidate info...");
        const candidateInfoData = {
            user_id: studentUser.id_user,
            cv: "path/to/cv.pdf",
            created_by_user_id: adminUser.id_user,
            updated_by_user_id: adminUser.id_user
        };
        await candidateInfoService.create(candidateInfoData);

        // Create application
        logger.info("Creating application...");
        const applicationData = {
            job_offer_id: jobOffer.id_job_offer,
            user_id: studentUser.id_user,
            cover_letter: "I am very interested in this position...",
            status: status.pending,
            created_by_user_id: adminUser.id_user,
            updated_by_user_id: adminUser.id_user
        };
        await applicationService.create(applicationData);

        // Create defense

        logger.info("Creating defense range...");
        const today = new Date();
        const sevenDaysLater = new Date(today);
        sevenDaysLater.setDate(today.getDate() + 7);

        const defenseRange = await prisma.defense_Range.create({
            data: {
                job_id: job.id_job,
                start_date: today,
                end_date: sevenDaysLater,
                created_by_user_id: adminUser.id_user,
                updated_by_user_id: adminUser.id_user
            }
        });
        logger.info("Creating defense...");
        const defenseData = {
            job_id: job.id_job,
            tutor_id: regularUser.id_user, // Changez jury_id en tutor_id
            candid_id: studentUser.id_user, // Ajoutez l'ID du candidat
            mentor: "Mentor Name", // Ajoutez un nom de mentor
            date: new Date("2025-06-15"),
            duration: 60,
            created_by_user_id: adminUser.id_user,
            updated_by_user_id: adminUser.id_user
        };
        await defenseService.create(defenseData);

        const defense = await prisma.defense.findFirst({
            where: { job_id: job.id_job }
        });
        if (!defense) throw new Error("Defense not found");

        logger.info("Creating tutor availabilities...");
        const tutorAvailabilities = await Promise.all([
            prisma.tutor_Disponibility.create({
                data: {
                    date: new Date("2025-06-10T09:00:00Z"),
                    defense_range_id: defenseRange.defense_range_id,
                    creator_id: regularUser.id_user // Le tuteur
                }
            }),
            prisma.tutor_Disponibility.create({
                data: {
                    date: new Date("2025-06-11T14:00:00Z"),
                    defense_range_id: defenseRange.defense_range_id,
                    creator_id: regularUser.id_user
                }
            })
        ]);

        // Create mentor availabilities
        logger.info("Creating mentor availabilities...");
        const mentorAvailabilities = await Promise.all([
            prisma.mentor_Disponibility.create({
                data: {
                    date: new Date("2025-06-10T09:00:00Z"),
                    defense_range_id: defenseRange.defense_range_id,
                    creator_id: adminUser.id_user // L'admin joue le rôle du mentor
                }
            }),
            prisma.mentor_Disponibility.create({
                data: {
                    date: new Date("2025-06-11T14:00:00Z"),
                    defense_range_id: defenseRange.defense_range_id,
                    creator_id: adminUser.id_user
                }
            })
        ]);

        const room = await prisma.room.create({
            data: {
                name: "S03",
                type: RoomType.Informatique,
                resourceCode: 119,
                created_by_user_id: adminUser.id_user,
                updated_by_user_id: adminUser.id_user

            }
        })



        // Create user defense
        /*
        logger.info("Creating user defense...");
        const userDefenseData = {
            user_id: studentUser.id_user,
            defense_id: defense.id_defense,
            type: Defense_user_type.student,
            created_by_user_id: adminUser.id_user,
            updated_by_user_id: adminUser.id_user
        };
        await userDefenseService.create(userDefenseData);
        */

        // Create summary
        logger.info("Creating summary...");
        const summaryData = {
            semester_id: semester1.id_semester,
            created_by_user_id: adminUser.id_user,
            updated_by_user_id: adminUser.id_user
        };
        await summaryService.create(summaryData);

        // Create curriculum
        logger.info("Creating curriculum...");
        const curriculum = await prisma.curriculum.create({
            data: {
                title: 'Réalisation d\'application',
                type: 'Alternance',
                created_by_user_id: adminUser.id_user,
            }
        });
        logger.info("Creating curriculum...");
        const curriculum1 = await prisma.curriculum.create({
            data: {
                title: 'Administration, gestion et exploitation des données',
                type: 'Alternance',
                created_by_user_id: adminUser.id_user,
            }
        });
        logger.info("Creating curriculum...");
        const curriculum2 = await prisma.curriculum.create({
            data: {
                title: 'Déploiement d\'application',
                type: 'Alternance',
                created_by_user_id: adminUser.id_user,
            }
        });

        logger.info("Creating curriculum for BUT 1...");
        const curriculumBUT1 = await prisma.curriculum.create({
            data: {
                title: 'BUT 1',
                type: 'Formation initiale',
                created_by_user_id: adminUser.id_user,
            },
        });

        logger.info("Creating curriculum for BUT 2...");
        const curriculumBUT2 = await prisma.curriculum.create({
            data: {
                title: 'BUT 2',
                type: 'Formation initiale',
                created_by_user_id: adminUser.id_user,
            },
        });

        logger.info("Creating curriculum for BUT 2 DACS...");
        const curriculumBUT2DACS = await prisma.curriculum.create({
            data: {
                title: 'BUT 2 DACS',
                type: 'Alternance',
                created_by_user_id: adminUser.id_user,
            },
        });

        logger.info("Creating curriculum for BUT 3 AGED...");
        const curriculumBUT3AGED = await prisma.curriculum.create({
            data: {
                title: 'BUT 3 AGED',
                type: 'Alternance',
                created_by_user_id: adminUser.id_user,
            },
        });

        logger.info("Creating curriculum for BUT 3 DACS...");
        const curriculumBUT3DACS = await prisma.curriculum.create({
            data: {
                title: 'BUT 3 DACS',
                type: 'Alternance',
                created_by_user_id: adminUser.id_user,
            },
        });

        logger.info("Creating curriculum for Année spéciale...");
        const curriculumAnneeSpeciale = await prisma.curriculum.create({
            data: {
                title: 'Année spéciale',
                type: 'Formation initiale',
                created_by_user_id: adminUser.id_user,
            },
        });

        logger.info("Creating curriculum for Licence professionnelle...");
        const curriculumLicencePro = await prisma.curriculum.create({
            data: {
                title: 'Licence professionnelle',
                type: 'Formation continue',
                created_by_user_id: adminUser.id_user,
            },
        });

        // Create module
        logger.info("Creating module...");
        const module = await prisma.module.create({
            data: {
                title: 'Développement Web',
                code: 'R5.01',
                semester: 4,
                apogee_code: 'UE-A6BR51B1',
                curriculum_id: curriculum.id_curriculum,
                td_hours: 20,
                tp_hours: 20,
                cm_hours: 0,
                pe_hours: 0,
                created_by_user_id: adminUser.id_user,
            }
        });

        const lesson1 = await prisma.lesson.create({
            data: {
                room_id: room.id_room,
                start_date: new Date("2025-06-11T14:00:00Z"),
                end_date: new Date("2025-06-11T16:00:00Z"),
                teacher_id: adminUser.id_user,
                comment: '',
                ade_id: '',
                module_id: module.id_module,
                type: LessonType.TD,
                created_by_user_id: adminUser.id_user,
                updated_by_user_id: adminUser.id_user
            }
        })
        const lesson2 = await prisma.lesson.create({
            data: {
                room_id: room.id_room,
                start_date: new Date("2025-07-11T08:00:00Z"),
                end_date: new Date("2025-07-11T10:00:00Z"),
                teacher_id: adminUser.id_user,
                comment: '',
                ade_id: '',
                module_id: module.id_module,
                type: LessonType.TD,
                created_by_user_id: adminUser.id_user,
                updated_by_user_id: adminUser.id_user
            }

        })
        const lesson3 = await prisma.lesson.create({
            data: {
                room_id: room.id_room,
                start_date: new Date("2025-01-01T08:00:00Z"),
                end_date: new Date("2025-01-01T10:00:00Z"),
                teacher_id: adminUser.id_user,
                comment: '',
                ade_id: '',
                module_id: module.id_module,
                type: LessonType.TD,
                created_by_user_id: adminUser.id_user,
                updated_by_user_id: adminUser.id_user
            }

        })

        await prisma.lesson_group.createMany({
            data: [
                { 
                    lesson_id: lesson1.id_lesson,
                    group_id: defaultGroup.id_group,
                    created_by_user_id: adminUser.id_user,
                    updated_by_user_id: adminUser.id_user
                },
                { 
                    lesson_id: lesson3.id_lesson, 
                    group_id: studentUser.id_group,
                    created_by_user_id: adminUser.id_user,
                    updated_by_user_id: adminUser.id_user
                },
                { 
                    lesson_id: lesson2.id_lesson, 
                    group_id: defaultGroup.id_group,
                    created_by_user_id: adminUser.id_user,
                    updated_by_user_id: adminUser.id_user
                }
            ]
        });

        const modificationTicket1 = await prisma.ticket_modification.create({
            data: {
                type: 'Change',
                old_lesson_id: lesson1.id_lesson,
                new_lesson_id: lesson2.id_lesson,
                user_id: adminUser.id_user,
                status: status.pending,
                created_by_user_id: adminUser.id_user,
                updated_by_user_id: adminUser.id_user
            }
        })
        const modificationTicket2 = await prisma.ticket_modification.create({
            data: {
                type: 'Change',
                old_lesson_id: lesson1.id_lesson,
                new_lesson_id: lesson2.id_lesson,
                user_id: adminUser.id_user,
                status: status.pending,
                created_by_user_id: adminUser.id_user,
                updated_by_user_id: adminUser.id_user
            }
        })
        const modificationTicket3 = await prisma.ticket_modification.create({
            data: {
                type: 'Change',
                old_lesson_id: lesson1.id_lesson,
                new_lesson_id: lesson2.id_lesson,
                user_id: adminUser.id_user,
                status: status.pending,
                created_by_user_id: adminUser.id_user,
                updated_by_user_id: adminUser.id_user
            }
        })

        // Create user module
        logger.info("Creating user module...");
        const userModule = await prisma.user_module.create({
            data: {
                user_id: adminUser.id_user,
                module_id: module.id_module,
                created_by_user_id: adminUser.id_user,
                td_hours: 20,
                tp_hours: 20,
                cm_hours: 0,
                pe_hours: 0,
            }
        });

        // Create evaluation
        logger.info("Creating evaluation...");
        const evaluationData = await prisma.evaluation.create({
            data: {
                module_id: module.id_module,
                evaluation_date: new Date("2024-11-15"),
                grade_deadline: new Date("2024-11-30"),
                created_by_user_id: adminUser.id_user,
                name: "eval",
            }
        });
        //#region Create from file

        const semesterList = [semester1.id_semester, semester2.id_semester, semester3.id_semester, semester4.id_semester, semester5.id_semester, semester6.id_semester]

        await CreateModule(adminUser.id_user, curriculum.id_curriculum)
        await CreateTeachers(authService, roleTeacher.id_role, roleSchedAdmin.id_role, roleStudent.id_role, adminUser.id_user, defaultGroup)
        await CreateGroups(adminUser.id_user, semesterList)
        await CreateRooms(adminUser.id_user)

        //#endregion

        logger.success("Seed completed successfully!");
    } catch (error) {
        logger.error("Error during seeding:", error);
        throw error;
    }

}

// Run the seed function
seed()
    .catch((error) => {
        console.error("Failed to seed database:", error);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });


async function CreateModule(adminUser: string, id_curriculum: string) {

    const data = JSON.parse(fs.readFileSync("./scripts/dataFile/module.json", 'utf8')).data;

    logger.info(`Insertion de ${data.length} modules...`);

    for (const item of data) {
        await prisma.module.create({
            data: {
                title: item.title,
                code: item.code,
                semester: item.semester,
                td_hours: item.td_hours,
                tp_hours: item.tp_hours,
                cm_hours: item.cm_hours,
                pe_hours: item.pe_hours,
                apogee_code: item.apogee_code,
                created_by_user_id: adminUser,
                curriculum_id: id_curriculum
            }
        });
    }

}

async function CreateTeachers(authService: AuthService, id_role1: string, id_role2: string, id_role3: string, adminUser: string, defaultGroup: any) { // change any
    const data = JSON.parse(fs.readFileSync("./scripts/dataFile/teachers.json", 'utf8')).data;
    logger.info(`Insertion de ${data.length} teachers...`);

    for (const item of data) {

        const firstName: string = item.firstName.replace(/\s/g, "-");
        const lastName: string = item.lastName.replace(/\s/g, "-");

        await authService.Register({
            identifier: firstName.replace(" ", "-") + "." + lastName,
            password: firstName + "_" + lastName + "9",
            first_name: firstName,
            last_name: lastName,
            resourceCode: item.resourceCode,
            address: "123 Admin Street",
            phone_number: "0123456789",
            birth_date: new Date("1990-01-01"),
            id_group: defaultGroup.id_group,
            univ_email: firstName + "." + lastName + "@university.com",
        } as Prisma.UserUncheckedCreateInput) ;

        const user = await prisma.user.findFirst({
            where: { identifier: firstName + "." + lastName }
        });

        // const user = await prisma.user.create({
        //     data: {
        //         identifier: ,
        //         password: bcrypt.hash(item.firstName + "_" + item.lastName),
        //         first_name: item.firstName,
        //         last_name: item.lastName,
        //         resourceCode: item.resourceCode,
        //         address: "123 Admin Street",
        //         phone_number: "0123456789",
        //         birth_date: new Date("1990-01-01"),
        //         univ_email: item.firstName + "." + item.lastName + "@university.com",
        //     }
        // });

        if (user?.identifier === "Ariane.Baron" || user?.identifier === "Aude.Joubert") {
            await prisma.user_role.create({
                data: {
                    role: {
                        connect: { id_role: id_role2 }
                    },
                    user: {
                        connect: { id_user: user.id_user }
                    },
                    created_by_user_id: adminUser
                }
            })
        } else if (user?.identifier === "student.user") {
            await prisma.user_role.create({
                data: {
                    role: {
                        connect: { id_role: id_role3 }
                    },
                    user: {
                        connect: { id_user: user.id_user }
                    },
                    created_by_user_id: adminUser
                }
            })
        }
        else {
            await prisma.user_role.create({
                data: {
                    role: {
                        connect: { id_role: id_role1 }
                    },
                    user: {
                        connect: { id_user: user.id_user }
                    },
                    created_by_user_id: adminUser
                }
            })
        }

    }

}

// async function CreateClassGroups(adminUser: string, semesterList: string[]){
//     const data = JSON.parse(fs.readFileSync("./scripts/dataFile/classGroups.json", 'utf8')).data;
//     console.log(`Insertion de ${data.length} class...`);

//     for (const item of data){
//         const classData = await prisma.class.create({
//             data: {
//                 class_name: item.title,
//                 semester: {
//                     connect: { id_semester: semesterList[item.semester -1] }
//                 },
//                 created_by: {
//                     connect: { id_user: adminUser }
//                 }
//             }
//         });

//         for (const group of item.groups){
//             await prisma.group.create({
//                 data:{
//                     group_name: group.name,
//                 class: {
//                     connect: { id_class: classData.id_class }
//                 },
//                 created_by: {
//                     connect: { id_user: adminUser }
//                 },
//                 }
//             })
//         }
//     }
// }

async function CreateGroups(adminUser: string, semesterList: string[]) {
    const data = JSON.parse(fs.readFileSync("./scripts/dataFile/groups.json", 'utf8')).data;
    logger.info(`Insertion de ${data.length} groups...`);

    for (const item of data) {
        await prisma.group.create({
            data: {
                group_name: item.name, resourceCode: item.resourceCode,
                semester: {
                    connect: { id_semester: semesterList[item.semester - 1] }
                },
                created_by: {
                    connect: { id_user: adminUser }
                },
            }
        })
    }


}

async function CreateRooms(adminUser: string) {
    const data = JSON.parse(fs.readFileSync("./scripts/dataFile/rooms.json", 'utf8')).data;
    logger.info(`Insertion de ${data.length} rooms...`);

    for (const item of data) {
        await prisma.room.create({
            data: {
                name: item.name,
                type: item.type,
                resourceCode: item.resourceCode,
                created_by: {
                    connect: { id_user: adminUser }
                },
            }
        })
    }
}
