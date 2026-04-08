import axios from "axios";
import { useState } from "react";

type UseGeoData = {
    total: string;
    current: string;
    size: string;
    crs: string;
    type: string;
    items: [];
    name: string;
    version: string;
    operation: string;
    time: string;
};

type GetPageItem = Pick<UseGeoData, 'total' | 'current' | 'size'>;
type GetRecord = Pick<UseGeoData, 'total' | 'current'>;
type GetResult = Pick<UseGeoData, 'crs' | 'type' | 'items'>;
type GetService = Pick<UseGeoData, 'name' | 'version' | 'operation'>;

const INITITAL_PAGE:GetPageItem = {
    total: "",
    current: "",
    size: ""
};

const INITITAL_RECORD:GetRecord = {
    total: "",
    current: ""
};

const INITITAL_RESULT:GetResult = {
    crs: "",
    type: "",
    items: []
};

const INITITAL_SERVICE:GetService = {
    name: "",
    version: "",
    operation: ""
};

const useGeoSearchAddress = () => {
    const [page, setPage] = useState<GetPageItem>(INITITAL_PAGE);
    const [record, setRecord] = useState<GetRecord>(INITITAL_RECORD);
    const [result, setResult] = useState<GetResult>(INITITAL_RESULT);
    const [service, setService] = useState<GetService>(INITITAL_SERVICE);

    const getSearchAddress = async (keyword: string) => {
        if (!keyword) return;
        await axios.get("/vworld/req/search", {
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
        }).then((res) => {
            if (res.data.response.status === "OK") {
                const page = res.data.response.page as GetPageItem;
                const record = res.data.response.record as GetRecord;
                const result = res.data.response.result as GetResult;
                const service = res.data.response.service as GetService;

                console.log({ page, record, result, service });

                setPage(page);
                setRecord(record);
                setResult(result);
                setService(service);
            }
        })
    };

    return { 
        getSearchAddress,
        page,
        record,
        result,
        service,
        setResult
    }
}
export default useGeoSearchAddress;