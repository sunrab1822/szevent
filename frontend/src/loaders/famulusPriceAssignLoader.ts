import type { LoaderFunctionArgs } from "react-router-dom";
import { getEvent } from "../actions/getEvent";
import { getFamulusPrices } from "../actions/getFamulusPrices";
import { fetchOfferVersion } from "../actions/getOfferVersion";
import { fetchOfferVersions } from "../actions/getOfferVersions";
import type { OfferVersion } from "../entitys/Offer";
import { store } from "../redux/store";

export interface FamulusPriceAssignLoaderData {
    initialOffer: OfferVersion | null;
    offerLoadFailed: boolean;
}

const getLatestVersion = (versions: OfferVersion[]): OfferVersion | null => {
    const currentVersion = versions.find((version) => version.current);
    if (currentVersion) return currentVersion;

    return versions.reduce<OfferVersion | null>(
        (latest, version) => (latest === null || version.version > latest.version ? version : latest),
        null
    );
};

export const famulusPriceAssignLoader = async ({ params }: LoaderFunctionArgs): Promise<FamulusPriceAssignLoaderData> => {
    const eventId = Number(params.id);
    if (Number.isNaN(eventId)) {
        return { initialOffer: null, offerLoadFailed: true };
    }

    await Promise.all([getEvent(eventId), getFamulusPrices()]);

    const event = store.getState().event.selectedEvent;
    if (event?.status !== "Megvalósult - UF igazolásra vár") {
        return { initialOffer: null, offerLoadFailed: false };
    }

    const versions = await fetchOfferVersions(eventId, "famulus");
    if (versions === false) {
        return { initialOffer: null, offerLoadFailed: true };
    }

    const latestVersion = getLatestVersion(versions);
    if (!latestVersion) {
        return { initialOffer: null, offerLoadFailed: true };
    }

    const detailedVersion = await fetchOfferVersion(latestVersion.id);
    return detailedVersion
        ? { initialOffer: detailedVersion, offerLoadFailed: false }
        : { initialOffer: null, offerLoadFailed: true };
};
