
export interface Listing {
    id: string;
    ownerId: string;
    title: string;
    describption: string;
    landmark: string;
    areaId: string;
    roomType: 'back-room'|'bachelor'|'house'|'apartment';
    price: number;
    deposit: number;
    electricity: 'prepaid'|'included'|'none';
    waterIncluded: boolean;
    wifi: boolean;
    ownBathroom: boolean;
    furnished: boolean;
    childrenAllowed: boolean;
    petsAllowed: boolean;
    secure: boolean;
    availableFrom: string;
    status: 'pending'|'approved'| 'rejected'| 'rented';
    photos:string[];
    createdAt: string;
}