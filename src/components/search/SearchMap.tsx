import { useEffect, useState } from "react"
import useGeoSearchAddress from "../../hooks/api/useGeoSearchAddress";
import Map from "../map/Map";

type GeoSearchAddressResult = {
    address: {
        bldnm: string,
        bldnmdc: string,
        category: string,
        parcel: string,
        road: string,
        zipcode: string
    },
    id: string,
    point: {
        x: string,
        y: string
    }
};

type GetResult = {
    crs: string,
    type: string,
    items: []
};

type GetPoint = {
    x: number,
    y: number
};

const INITITAL_RESULT:GetResult = {
    crs: "",
    type: "",
    items: []
};

const INITIAL_POINT:GetPoint = {
    x: 0,
    y: 0
}

const SearchMap = () => {
    const [keyword, setKeyword] = useState<string>("");
    const [coords, setCoords] = useState<GetPoint>(INITIAL_POINT);

    const { getSearchAddress, result, setResult } = useGeoSearchAddress();

    const handleSearchList = async () => {
        if (!keyword) return;

        setResult(INITITAL_RESULT);
        try {
            await getSearchAddress(keyword);
        } catch (e) {
            console.error(e);
        };
    };

    useEffect(() => {
        handleSearchList();
    }, [keyword])

    return (
        <div
            style={{
                display: "flex"
            }}
        >
            <div 
                style={{ 
                    display: "flex",
                    flexDirection: "column"
                }}
            >
                <input
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    placeholder="주소 입력"
                />
                <div
                    style={{
                        width: "500px",
                        height: "auto",
                        padding: "20px",
                        boxSizing: "border-box",
                        border: "1px solid black",
                        display: "flex",
                        flexDirection: "column",
                        gap: "10px"
                    }}
                >
                    {
                        result.items.map((resultInfo: GeoSearchAddressResult, index) => {
                            return (
                                <ul 
                                    key={Number(resultInfo.point.x) - Number(resultInfo.point.y)} 
                                    onClick={() => { 
                                        setCoords({ 
                                            x: Number(resultInfo.point.x), 
                                            y: Number(resultInfo.point.y) 
                                        }) 
                                    }}
                                >
                                    <li>{resultInfo.address.bldnm} {resultInfo.address.bldnmdc}</li>
                                    <li>우편번호: {resultInfo.address.zipcode}</li>
                                    <li>도로명: {resultInfo.address.road}</li>
                                </ul>
                            )
                        })
                    }
                </div>
            </div>
            <Map coords={coords} />
        </div>
    )
}
export default SearchMap