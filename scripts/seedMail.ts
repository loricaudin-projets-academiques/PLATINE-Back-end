// import { Skill } from './../src/types/profRessources';
// import prisma from "@/libs/prisma";
// import { User } from "@prisma/client";


// async function seed() {
 
//     console.log("Ajout de 2 utilisateurs...")
//     const user = await prisma.user.create({
//         data:{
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