import { Skill } from './../src/types/profRessources';
import prisma from "@/libs/prisma";
import { User } from "@prisma/client";


// async function seed() {
 
//     console.log("Ajout de 2 professeurs...")
//     const user = await prisma.user.create({
//         data:{
//                 id_user: "user",
//                 identifier: "admin.user",
//                 password: "hashed_password_here",
//                 first_name: "Admin",
//                 last_name: "User",
//                 address: "123 Admin Street",
//                 phone_number: "0123456789",
//                 birth_date: new Date("1990-01-01"),
//                 univ_email: "admin@university.com",
//         }
//     })

//     console.log("c'est bon")
    
//     console.log("Ajout d'un module")
//     const module = await prisma.module.create({
//         data:{
//             id_module: "nan",
//             apogee_code: "dsf",
//             cm_hours: 34,
//             code: "oe",
//             pe_hours: 3,
//             semester: 2,
//             td_hours: 3,
//             title: "Maths",
//             tp_hours: 4,
//             type: "oe"
//         }
//     })

//     console.log("c'est bon")
//     console.log("Ajout d'un skill")
//     const skill = await prisma.skill.create({
//         data: {
//             id_skill: "oe",
//             description : "dsf",
//             title: "fsdf",
//         }
//     })

//     console.log("c'est bon")
//     console.log("Ajout de module_skill")
//     await prisma.module_skill.create({
//         data:{
//             coefficient: 3,
//             created_by_user_id: user.id_user,
//             updated_by_user_id: user.id_user,
//             module_id: module.id_module,
//             skill_id: skill.id_skill
//         }
//     })

//     console.log("c'est bon")
//     console.log("Ajout de user_module")
//     await prisma.user_module.create({
//         data:{
//             module_id: user.id_user,
//             cm_hours: 3,
//             created_by_user_id: user.id_user,
//             pe_hours: 4,
//             td_hours: 5,
//             tp_hours: 4,
//             updated_by_user_id: user.id_user,
//             user_id: user.id_user,
//         }
//     })
//     console.log("c'est tout bon")
// }

// // Run the seed function
// seed()
//     .catch((error) => {
//         console.error("Failed to seed database:", error);
//         process.exit(1);
//     })
//     .finally(async () => {
//         await prisma.$disconnect();
//     });
