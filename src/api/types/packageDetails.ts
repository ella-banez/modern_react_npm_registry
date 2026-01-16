export interface packageDetails {
    name: string;
    description: string;
    readme: string;
    author:{
        name: string;
        email: string;
    }
    maintainers: {
        name: string;
        email: string;
    }[];
    license: string;
    version: string;
    keywords?: string[];
}