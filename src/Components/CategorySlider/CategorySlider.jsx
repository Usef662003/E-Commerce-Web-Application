import { useQuery } from '@tanstack/react-query';
import axios from 'axios'
import Slider from "react-slick";


export default function CategorySlider() {

    function getSubcategories(){
        return axios.get(`https://ecommerce.routemisr.com/api/v1/categories`)
    }

    let {data} = useQuery({
        queryKey: ["Subcategories"],
        queryFn: getSubcategories
    })

    let settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 6,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2000,
        arrows: false,
        autoplaySpeed: 1500,
        speed: 2000
    };



    return (
        <div  className='m-0'>
            <Slider {...settings}>
                {data?.data?.data?.map((img) => {
                    return <div key={img._id} className=' group'>
                        <img src={img?.image} alt={img?.name} className="w-full block h-[200px]" />
                        <p className='text-center p-2 text-gray-700 font-[600]  group-hover:text-blue-900 group-hover:font-[800] transition-all duration-500 '>{img?.name}</p>
                    </div>
                }
                )} 
            </Slider>
        </div>
    )
}
