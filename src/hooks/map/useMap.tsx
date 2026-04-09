import { useEffect, useState, useRef } from 'react';
import GeoJSON from "ol/format/GeoJSON";
import { Map as OlMap, View } from 'ol';
import { fromLonLat } from 'ol/proj';
import TileLayer from 'ol/layer/Tile';
import VectorLayer from 'ol/layer/Vector';
import Vector from 'ol/source/Vector';
import { Style, Stroke, Fill } from 'ol/style';
import { OSM } from 'ol/source';
import { defaults } from 'ol/control';
import proj4 from 'proj4';
import { register } from 'ol/proj/proj4';

proj4.defs(
    'EPSG:5179',
    '+proj=tmerc +lat_0=38 +lon_0=127.5 +k=0.9996 +x_0=1000000 +y_0=2000000 +ellps=GRS80 +units=m +no_defs'
);

register(proj4); 

const useMap = () => {
    const [map, setMap] = useState<OlMap | null>(null);
    const mapRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (!mapRef.current) return;

        // ✅ GeoJSON Source (경로 + 좌표계 변환)
        const vectorSource = new Vector({
            // url: "/geojson/trans_geojson_nam-gu.geojson", // ⭐ public 기준 경로
            url: "/geojson/gwangju_nam-gu.geojson", // ⭐ public 기준 경로
            format: new GeoJSON({
                dataProjection: 'EPSG:5179',
                featureProjection: 'EPSG:3857'
            }),
        });

        // ✅ 기본 스타일
        const defaultStyle = new Style({
            stroke: new Stroke({
                color: "rgba(0,255,255,0.8)",
                width: 2
            }),
            fill: new Fill({
                color: "rgba(0,255,255,0.2)"
            })
        });

        // ✅ hover 스타일
        const hoverStyle = new Style({
            stroke: new Stroke({
                color: "rgba(255,0,0,1)",
                width: 3
            }),
            fill: new Fill({
                color: "rgba(255,0,0,0.2)"
            })
        });

        // ✅ 타일 레이어
        const tileLayer = new TileLayer({
            source: new OSM({
                attributions: ''
            })
        });

        // ✅ 벡터 레이어
        const vectorLayer = new VectorLayer({
            source: vectorSource,
            style: defaultStyle
        });

        // ✅ View
        const view = new View({
            center: fromLonLat([126.90, 35.14]), // 초기 위치 (광주 남구 근처)
            zoom: 14
        });

        // ✅ Map 생성
        const mapInstance = new OlMap({
            target: mapRef.current,
            controls: defaults({
                zoom: false,
                rotate: false,
                attribution: false
            }),
            layers: [
                tileLayer,
                vectorLayer
            ],
            view
        });

        // ✅ GeoJSON 로드 후 화면 이동
        vectorSource.on('featuresloadend', () => {
            const extent = vectorSource.getExtent();

            if (extent) {
                mapInstance.getView().fit(extent, {
                    padding: [50, 50, 50, 50],
                    duration: 300
                });
            }
        });

        // =========================
        // 🔥 1. 지도 클릭 좌표 찍기
        // =========================
        mapInstance.on('click', (evt) => {
            const coord = evt.coordinate;
            console.log('지도 좌표 (EPSG:3857):', coord);
        });

        // =========================
        // 🔥 2. hover 하이라이트
        // =========================
        let hoveredFeature: any = null;

        mapInstance.on('pointermove', (evt) => {
            if (hoveredFeature) {
                hoveredFeature.setStyle(undefined);
                hoveredFeature = null;
            };

            mapInstance.forEachFeatureAtPixel(evt.pixel, (feature) => {
                hoveredFeature = feature;
                hoveredFeature.setStyle(hoverStyle);
                return true;
            });
        });

        // ✅ 디버깅 (필요하면 사용)
        vectorSource.on('addfeature', () => {
            console.log('feature loaded');
        });

        setMap(mapInstance);

        return () => {
            mapInstance.setTarget(undefined);
        };
    }, []);

    return {
        mapRef,
        map
    };
};

export default useMap;