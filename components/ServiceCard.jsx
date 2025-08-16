import Tilt from "react-parallax-tilt";
import Image from "next/image";

const ServiceCard = ({ title, icon, index }) => {
  return (
    <Tilt className="xs:w-[250px] w-full z-20">
      <div className="w-full green_pink_gradient p-[3px] rounded-[20px] shadow-card">
        <div
          options={{
            max: 45,
            scale: 1,
            speed: 450,
          }}
          className="bg-secondary-100  rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col"
        >
          <Image
            src={icon}
            width={30}
            height={30}
            alt={title}
            className="w-16 h-16 object-contain"
          />
          <h3 className="text-white text-[20px] text-center">{title}</h3>
        </div>
      </div>
    </Tilt>
  );
};

export default ServiceCard;
