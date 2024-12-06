import prisma from "@/libs/prisma";

async function listUsers(req, res) {

    res.status(200).json({message: "Liste des utilisateurs"});
}

export {listUsers};