import type { packageDetails } from "../types/packageDetails";

const FEATURED_PACKAGES = [
    "react",
    "typescript",
    "esbuild",
    "vite",
];

export async function getFeaturedPackages() {

    const packagePromises = FEATURED_PACKAGES.map(async (packageName) => {  

        const res = await fetch(`https://registry.npmjs.org/${packageName}`);
        const data = await res.json();

        return data as packageDetails;
    });

    const data = await Promise.all(packagePromises);
    return data as packageDetails[];
}
