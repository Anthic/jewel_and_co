
import Banner from "../components/Banner";
import CollectionSection from "../components/CollectionSection";
import FirstPart from "../components/FirstPart";
import SecondPart from "../components/SecondPart";
import Slider from "../components/Slider";
import VideoSection from "../components/VideoSection";

const Home = () => {
  return (
    <div>
      <Banner></Banner>
      <div className="py-20" style={{ background: "linear-gradient(to right, #312F30, #4E433E)" }}>
      <CollectionSection></CollectionSection>
    </div>
    <div className="py-20" style={{ background: "linear-gradient(to right, #312F30, #4E433E)" }}>
      <FirstPart></FirstPart>
      <SecondPart></SecondPart>
    </div>
    <div>
      <VideoSection></VideoSection>
    </div>
    <div style={{ background: "linear-gradient(to right, #312F30, #4E433E)" }}>
      <Slider></Slider>
    </div>
    </div>

  );
};

export default Home;
