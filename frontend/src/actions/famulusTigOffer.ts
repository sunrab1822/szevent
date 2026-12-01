import type { SelectedItem } from "../entitys/famulusPrice";

export const famulusTigOffer = async (id: number, offers: SelectedItem[], comment?: string): Promise<boolean> => {
    try {
        const response = await fetch(`${import.meta.env.VITE_API_ORIGIN}/api/legal/TIG`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem(`${import.meta.env.VITE_AUTH_TOKEN}`)}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                id,
                offers,
                ...(comment ? { comment } : {}),
            }),
            method: "POST",
        });

        return response.ok;
    } catch {
        return false;
    }
};
