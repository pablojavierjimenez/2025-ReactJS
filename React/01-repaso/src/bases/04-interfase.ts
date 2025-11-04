
export interface Person {
    firstName: string;
    lastName: string;
    age: number;
    address: Address;
}

interface Address {
    street?: string;
    city: string;
    country?: string;
    zip?: string;
}