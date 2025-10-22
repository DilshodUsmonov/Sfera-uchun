import HeraCarusel from "../Component/HeraCarusel"
import FeatureBar from "../Component/FeatureBar"
import Categories from "../CategorySlider"
import CategoryBanners from "../Component/CategoryBanners"
import BestSallers from "../Component/Bestsallers"
import Brends from "../Component/Brends"
import ProductList from "../Component/ProductList"
import NashemMagazin from "../Component/NashemMagazin"
import Card from "../Component/Card"
import PosdliniNovosti from "../Component/PosdliniNovosti"


export default function Main() {

    return (
        <>
        <HeraCarusel></HeraCarusel>
        <FeatureBar></FeatureBar>
        <Categories></Categories>
        <CategoryBanners></CategoryBanners>
        <BestSallers/>
        <Brends/>
        <ProductList/>
        <NashemMagazin/>
        <PosdliniNovosti/>

       
        </>
    )
}