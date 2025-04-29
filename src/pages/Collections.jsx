import CollectionBanner from "../components/CollectionBanner";
import Slider from "../components/Slider";


const Collections = () => {
    return (
        <div style={{ background: "linear-gradient(to right, #312F30, #4E433E)" }}>
          <CollectionBanner></CollectionBanner>
          <div style={{ background: "linear-gradient(to right, #312F30, #4E433E)" }}>
            <Slider></Slider>
          </div>
          
        </div>
        
    );
};

export default Collections;