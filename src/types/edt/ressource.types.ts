export interface GroupRessourceType{
    id_group: string;
    group_name: string;
    resourceCode: number;
}

export interface UserRessourceType{
    id_user: string;
    first_name: string;
    last_name: string;
    resourceCode: number;
}

export interface RoomType{
    name: string;
    id_room: string;
    ressource_code: number;
}

export interface AllRessourcesType{
    teachers: UserRessourceType[];
    groups: GroupRessourceType[];
    rooms: RoomType[];
}
