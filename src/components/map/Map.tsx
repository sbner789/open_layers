import { useEffect, useState } from 'react'
import { Map as OlMap, View } from 'ol'
import { fromLonLat } from 'ol/proj';
import TileLayer from 'ol/layer/Tile'
import { OSM } from 'ol/source'
import useMapController from '../../hooks/map/useMapController'
import useMap from '../../hooks/map/useMap';

type MapNeedProps = {
    coords: {
        x: number,
        y: number
    }
}

const Map = () => {
    //const [map, setMap] = useState<OlMap | ''>('');

    const { mapRef, map } = useMap()

    const { 
        zoomIn, 
        zoomOut, 
        rotateRight, 
        rotateLeft,
        reset 
    } = useMapController({ map });

    // useEffect(() => {
    //     const map = new OlMap({
    //         target: 'map',
    //         controls: [],
    //         layers: [
    //             new TileLayer({
    //                 source: new OSM()
    //             })
    //         ],
    //         view: new View({
    //             center: [0, 0],
    //             zoom: 2,
    //         }),
    //     });

    //     setMap(map);

    //     return () => {
    //         map.setTarget('');
    //     }
    // }, [])

    // useEffect(() => {
    //     if (!map || !coords) return;

    //     if (coords.x != 0 || coords.y != 0) {
    //         const view = map.getView();

    //         const converted = fromLonLat([coords.x, coords.y]);

    //         view.animate({
    //             center: converted,
    //             zoom: 16,
    //             duration: 500,
    //         });
    //     }
    // }, [coords, map]);

    return (
        <div 
            style={{ 
                width: "100%", 
                height: "100%", 
                display: "flex",
                flexDirection: "column", 
                justifyContent: "center", 
                alignItems: "center" 
            }}
        >
            {/* <div
                style={{
                    display: "flex", 
                }}
            >
                <button onClick={zoomIn}>+</button>
                <button onClick={zoomOut}>-</button>
                <button onClick={rotateRight}>+30º</button>
                <button onClick={rotateLeft}>-30º</button>
                <button onClick={reset}>reset</button>
            </div>
            <div id="map" style={{ width: "1280px", height: "760px" }} /> */}
            <div ref={mapRef} style={{ width: "1280px", height: "760px" }} />
        </div>
    )
}
export default Map