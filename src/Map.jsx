import {ComposableMap, Geographies, Geography} from "react-simple-maps"
import clsx from "clsx"

export default function Map (props) {

    const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";
    return (
        /*map */
        <div className="maps">

            {!props.isLost &&
            <div className= "map" style={{ width: "100%", maxWidth: 800, margin: "0 auto" }}>
                <ComposableMap>
                <Geographies geography={geoUrl}>
                    {({ geographies }) =>
                    
                    geographies.map((geo) => {

                        const isCurrent = geo.properties.name === props.currentCountry;
                        
                        return (<Geography key={geo.rsmKey} geography={geo} className={clsx(isCurrent && "red")}/>)
                    })
                    }
                </Geographies>
                </ComposableMap>
            </div>}
            {props.isLost &&
            <div className= "map" style={{ width: "100%", maxWidth: 800, margin: "0 auto" }}>
                <ComposableMap>
                <Geographies geography={geoUrl}>
                    {({ geographies }) =>
                    
                    geographies.map((geo) => {

                        let isWrong = props.countryArr.includes(geo.properties.name);

                        return (<Geography 
                                key={geo.rsmKey} 
                                geography={geo} 
                                className={clsx(isWrong && "pink")}

                                />)
                    })
                    }
                </Geographies>
                </ComposableMap>
            </div>}

        </div>
    );
}
