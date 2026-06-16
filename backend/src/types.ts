export interface ServerInventory {
    client: string;

    id: string;
    name: string;
    status: string;

    zone?: string;
    vpc?: string;

    profile?: string;

    image?: string;
    osVersion?: string;

    privateIp?: string;
    publicIp?: string;

    createdAt?: string;
}

export const REGIONS = [
    {
        code: "us-south",
        location: "Dallas"
    },
    {
        code: "eu-de",
        location: "Frankfurt"
    },
    {
        code: "eu-gb",
        location: "London"
    },
    {
        code: "eu-es",
        location: "Madrid"
    },
    {
        code: "ca-mon",
        location: "Montreal"
    },
    {
        code: "jp-osa",
        location: "Osaka"
    },
    {
        code: "jp-tok",
        location: "Tokyo"
    },
    {
        code: "au-syd",
        location: "Sydney"
    },
    {
        code: "br-sao",
        location: "Sao Paulo"
    },
    {
        code: "in-che",
        location: "Chennai"
    },
    {
        code: "in-mum",
        location: "Mumbai"
    },
    {
        code: "us-east",
        location: "Washington DC"
    },
    {
        code: "ca-tor",
        location: "Toronto"
    }
];

export interface PowerVsServer {
    client: string;

    workspace: string;

    region: string;

    id: string;

    name: string;

    status: string;

    // osType: string;

    osVersion: string;

    privateIp?: string;

    publicIp?: string;

    // cpu: number;

    // memoryGb: number;

    // privateIps: string;

    createdAt: string;
}