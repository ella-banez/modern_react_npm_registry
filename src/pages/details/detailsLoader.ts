import type { Params } from "react-router-dom";
import type { packageDetails } from "../../api/types/packageDetails";
import { getPackage } from "../../api/queries/getPackage";

interface LoaderArgs{
    params: Params;
}

export interface DetailsLoaderResult {
    details: packageDetails;
}

export async function detailsLoader( {params}: LoaderArgs) : Promise<DetailsLoaderResult> {

    const {name} = params;

    if (!name) {
        throw new Error("Package name is required");
    }

    const details = await getPackage(name);
    
    console.log(details);
    return {details};

}