import Korzinka from "../pages/Korzinka";
import KorzinkaActions from "./KorzinkaActions";
import KorzinkaCard from "./KorzinkaCard";
import KorzingaImage from "./KorzinkaImage";

export default function KorzinkaDetails() {
    return (
      <>
        <h3 className="text-[33px] font-medium mb-10 mt-10">Дрель-шуруповерт аккумуляторная MAKITA DF 347DWE14 В 1,5 А/ч</h3>
        <div className="  h-[544px] flex justify-between">
          <KorzingaImage />
          <KorzinkaCard />
          <KorzinkaActions />
        </div>
      </>
    );
}