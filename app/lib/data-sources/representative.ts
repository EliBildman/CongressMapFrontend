
// const BACKEND_URL = process.env.NEXT_BACKEND_URL
const BACKEND_URL = "http://127.0.0.1:5000"

export async function getRepresentativeInfo(lat: number, lon: number) {
    const info = (await fetch(`${BACKEND_URL}/congress/representatives?lat=${lat}&lon=${lon}`)).json()
    return info;
}