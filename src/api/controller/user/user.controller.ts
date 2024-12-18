import { User } from "@prisma/client";

async function listUsers(req, res) {
    let users: User[] = [{
        id_user: "1",
        identifier: "p2201267",
        univ_email: "loric.audin@etu.univ-lyon1.fr",
        password: "incorrect",
        first_name: "Loric",
        last_name: "Audin",
        address: "19 Rue de Montagny 69700 Givors",
        phone_number: "0644444444",
        birth_date: undefined,
        legal_guardian_phone: "",
        legal_guardian_firstname: "",
        legal_guardian_lastname: "",
        id_group: "",
        created_date: undefined,
        updated_date: undefined,
        created_by_user_id: "",
        updated_by_user_id: ""
    }]

    res.status(200).json(users);
}

export {listUsers};