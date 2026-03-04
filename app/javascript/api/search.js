export async function searchListings(params) {
    const query = new URLSearchParams(params).toString();
    const response = await fetch(`/api/search?${params}`);

    if(!response.ok) {
        throw new Error("Failed to fetch listings");
    }
    return response.json();

}