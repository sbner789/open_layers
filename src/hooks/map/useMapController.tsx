import { Map as OlMap, View } from 'ol';

type UseMapCtrllerNeedProps = {
    map: OlMap | ''
};

const DEGREE_30 = (30 * Math.PI) / 180;

const useMapController = ({ map } : UseMapCtrllerNeedProps) => {
    const controlView = (callback: (view: View) => void) => {
        if (!map) return;
        const view = map.getView() as View;
        callback(view);
    };

    const zoomIn = () => {
        controlView(view => {
                view.animate({
                    zoom: (view.getZoom() ?? 0) + 1,
                    duration: 500
                })
            }
        )
    };

    const zoomOut = () => {
        controlView(view => {
                view.animate({
                    zoom: (view.getZoom() ?? 0) - 1,
                    duration: 500
                })
            }
        )
    };

    const rotateRight = () => {
        controlView(view =>
            view.animate({
                rotation: (view.getRotation() ?? 0) + DEGREE_30,
                duration: 500
            })
        );
    };

    const rotateLeft = () => {
        controlView(view =>
            view.animate({
                rotation: (view.getRotation() ?? 0) - DEGREE_30,
                duration: 500
            })
        );
    };
    
    const reset = () => {
        controlView(view => 
            view.animate({
                zoom: 0,
                center: [0, 0]
            })
        )
    }; 

    return { 
        zoomIn, 
        zoomOut, 
        rotateRight, 
        rotateLeft,
        reset 
    }
}
export default useMapController;