import axios from "axios";

export const getCoordFromAddress = async (address: string) => {
    const res = await axios.get("/vworld/req/address", {
        params: {
            service: "address",
            request: "getcoord",
            version: "2.0",
            crs: "EPSG:4326",
            type: "ROAD",
            address,
            key: import.meta.env.VITE_VWORLD_KEY,
            format: "json",
        },
    })

    console.log(res);
    // if (res.data.response.status !== "OK") {
    //     throw new Error("주소 검색 실패");
    // }

    // const { x, y } = res.data.response.result.point;

    // return {
    //     lon: Number(x),
    //     lat: Number(y),
    // };
};

export const getSearchAddress = async (keyword: string) => {
    const res = await axios.get("/vworld/req/search", {
        params: {
            service: "search",
            request: "search",
            version: "2.0",
            size: 10,
            page: 1,
            query: keyword,
            type: "ADDRESS",
            category: "ROAD",
            format: "json",
            key: import.meta.env.VITE_VWORLD_KEY, 
        }
    })

    console.log(res);
};