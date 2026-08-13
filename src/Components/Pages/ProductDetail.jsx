import React, { useState } from 'react'
import Breadcrumbs from '../Common/Breadcrumbs'
import { MdOutlineStarBorderPurple500 } from "react-icons/md";
import { FaCircle } from "react-icons/fa6";
import { Link } from 'react-router';
import { MdOutlineLocalShipping } from "react-icons/md";
import { FaPlus } from "react-icons/fa6";
import { FaMinus } from "react-icons/fa6";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';


export default function ProductDetail() {
  let [filterExpand, setFilterExpand] = useState(0);

  return (
    <section>
      <Breadcrumbs title1='Furniture' title2='&nbsp;&nbsp;/&nbsp;&nbsp;All Living Room' />

      <div className='flex lg:flex-row flex-col lg:gap-10 gap-4 lg:mx-[50px] lg:py-15 py-5 max-h-[200vh] lg:mb-[100px]'>
        <div className='w-[65%] overflow-y-auto scrollbar-none lg:grid lg:grid-cols-2 hidden'>
          <img src='/ImagesHC/imgi_2_CatNav_Fall_NewArrivals.jpg' />
          <img src='/ImagesHC/imgi_29_Hayward_Console-MFRN3562-NVY-54-MAIN-T.jpg' />
          <img src='/ImagesHC/imgi_30_Hayward_Console-MFRN3562-NVY-54-D1-T.jpg' />
          <img src='/ImagesHC/imgi_31_studiomcgee-Fall-2026950721.jpg' />
          <img src='/ImagesHC/imgi_32_studiomcgee-Fall-2026950231_1dac65c7-d89d-420e-aa42-2fa0bca00c69.jpg' />
          <img src='/ImagesHC/imgi_33_Hayward_Console-MFRN3562-NVY-54-D2-T.jpg' />
          <img src='/ImagesHC/imgi_34_Hayward_Console-MFRN3562-NVY-54-D3-T.jpg' />
          <img src='/ImagesHC/imgi_35_Hayward_Console-MFRN3562-NVY-72-MAIN-T.jpg' />
          <img src='/ImagesHC/imgi_36_Hayward_Console-MFRN3562-NVY-72-D1-T.jpg' />
        </div>
        <div className='lg:hidden w-full '>
          <Swiper
            // autoplay={{ delay: 2500, disableOnInteraction: false }}
            slidesPerView={1.3}
            spaceBetween={10}
            // modules={[Autoplay]}
            loop={true}
            className='w-full'
          >
            <SwiperSlide >
              <img src='/ImagesHC/imgi_2_CatNav_Fall_NewArrivals.jpg' className=' object-cover sm:w-[588px] sm:h-[500px]' />
            </SwiperSlide>
            <SwiperSlide >
              <img src='/ImagesHC/imgi_29_Hayward_Console-MFRN3562-NVY-54-MAIN-T.jpg' className=' object-cover sm:w-[588px] sm:h-[500px]' />
            </SwiperSlide>
            <SwiperSlide >
              <img src='/ImagesHC/imgi_30_Hayward_Console-MFRN3562-NVY-54-D1-T.jpg' className=' object-cover sm:w-[588px] sm:h-[500px]' />
            </SwiperSlide>
            <SwiperSlide >
              <img src='/ImagesHC/imgi_31_studiomcgee-Fall-2026950721.jpg' className=' object-cover sm:w-[588px] sm:h-[500px]' />
            </SwiperSlide>
            <SwiperSlide >
              <img src='/ImagesHC/imgi_32_studiomcgee-Fall-2026950231_1dac65c7-d89d-420e-aa42-2fa0bca00c69.jpg' className=' object-cover sm:w-[588px] sm:h-[500px]' />
            </SwiperSlide>
            <SwiperSlide >
              <img src='/ImagesHC/imgi_33_Hayward_Console-MFRN3562-NVY-54-D2-T.jpg' className=' object-cover sm:w-[588px] sm:h-[500px]' />
            </SwiperSlide>
            <SwiperSlide >
              <img src='/ImagesHC/imgi_34_Hayward_Console-MFRN3562-NVY-54-D3-T.jpg' className=' object-cover sm:w-[588px] sm:h-[500px]' />
            </SwiperSlide>
            <SwiperSlide >
              <img src='/ImagesHC/imgi_35_Hayward_Console-MFRN3562-NVY-72-MAIN-T.jpg' className=' object-cover sm:w-[588px] sm:h-[500px]' />
            </SwiperSlide>
            <SwiperSlide >
              <img src='/ImagesHC/imgi_36_Hayward_Console-MFRN3562-NVY-72-D1-T.jpg' className=' object-cover sm:w-[588px] sm:h-[500px]' />
            </SwiperSlide>
          </Swiper>
        </div>
        <aside className='w-full lg:w-[35%] text-[#1C1C1C] flex flex-col gap-2 overflow-y-auto scrollbar-none px-[20px] lg:px-0'>
          <h1 className='text-[24px] lg:text-[28px]'>Hayward Console</h1>
          <h2 className='text-lg'>$2,198.00</h2>
          <p className='text-xs sm:text-sm'>Starting at $107/mo or 0% APR with Affirm. <span className='underline cursor-pointer lg:inline block'>See if you qualify</span></p>
          <div className='flex flex-wrap items-center py-3 '>
            <MdOutlineStarBorderPurple500  />
            <MdOutlineStarBorderPurple500  />
            <MdOutlineStarBorderPurple500  />
            <MdOutlineStarBorderPurple500  />
            <MdOutlineStarBorderPurple500  />
            <p className='text-xs pl-2'>(0 review)</p>
            <p className='px-5 text-slate-300 lg:block hidden'>|</p>
            <p className='underline cursor-pointer lg:inline block text-xs lg:pt-0 pt-2'>Shop the Hayward Collection</p>
          </div>
          <hr className='text-slate-300' />

          <div className='py-2'>
            <h2>
              <span className='font-medium'>Size: </span><span>54"</span></h2>
            <div className='flex gap-5 mt-2'>
              <button className='border-2 py-3 px-4 cursor-pointer bg-black text-white'>54"</button>
              <button className='border-1 py-3 px-4 cursor-pointer hover:border-2'>72"</button>
            </div>

          </div>
          

          <p className='flex gap-3 items-center text-sm py-5'>
            <FaCircle className='text-green-500' />
            <span>Available to ship: 4-6 Business Days.</span>
          </p>

          <button className='bg-black text-white text-lg py-2 uppercase cursor-pointer'>Add to Cart</button>

          <div className='flex gap-5 items-center text-sm py-3'>
            <MdOutlineLocalShipping className='text-xl' />
            <div className='flex flex-col '>
              <h5 className='font-medium'>White Glove Delivery</h5>
              <p>Unpacked and assembled in your room of choice.</p>
              <span className='underline cursor-pointer'>Learn More</span>
            </div>
          </div>
          <hr className='text-slate-300' />
          <div className='flex flex-col gap-2 text-sm py-5'>
            <h2 className='text-lg font-[cormorant-garamond]'>Why We Love this</h2>
            <p>Part of our exclusive Hayward Collection, the Hayward Console brings antique character and useful storage to entryways and living spaces. Inspired by vintage bamboo chinoiserie writing desks, the silhouette pairs softly flared legs with faux bamboo detailing crafted from turned mahogany for depth, texture, and a collected feel. Finished in a rich inky navy, it’s detailed with oil-rubbed bronze hardware and soft-close undermount drawers for quiet elegance. Offered in two sizes, Shea loves styling it behind a sofa or in an entryway, with the open lower shelf layered with baskets, books, or ottomans.</p>
          </div>
          <div className='w-full'>
            <h3 className='py-4 border-t border-gray-300'>
              <button className='flex w-full items-center justify-between cursor-pointer'
                onClick={() => setFilterExpand(filterExpand == 1 ? 0 : 1)}>

                <span className=' font-medium text-[#1C1C1C]'>Dimension</span>
                <span>
                  {filterExpand == 1 ?
                    <FaMinus className='text-gray-400 hover:text-gray-600 text-lg' /> :
                    <FaPlus className='text-gray-400 hover:text-gray-600 text-lg' />}
                </span>
              </button>
            </h3>
            {filterExpand == 1 &&
              <ul className='ml-5 list-disc text-sm '>
                <li className='py-1'>72" Dimensions:</li>
                <li className='py-1'>Overall: 72" W x 18" D x 31.5" H</li>
                <li className='py-1'>Interior Drawer Dimensions: 19.75" W x 11" D x 2.5" H</li>
                <li className='py-1'>Under Clearance: 5"</li>
                <li className='py-1'>Leg Height: 5"</li>
                <br />
                <li className='py-1'>54" Dimensions:</li>
                <li className='py-1'>Overall: 54" W x 18" D x 31.5" H</li>
                <li className='py-1'>Interior Drawer Dimensions: 21.75" W x 11" D x 2.5" H</li>
                <li className='py-1'>Under Clearance: 5"</li>
                <li className='py-1'>Leg Height: 5"</li>
              </ul>
            }
          </div>
          <div className='w-full'>
            <h3 className='py-4 border-t border-gray-300'>
              <button className='flex w-full items-center justify-between cursor-pointer'
                onClick={() => setFilterExpand(filterExpand == 2 ? 0 : 2)}>

                <span className=' font-medium text-[#1C1C1C]'>Materials</span>
                <span>
                  {filterExpand == 2 ?
                    <FaMinus className='text-gray-400 hover:text-gray-600 text-lg' /> :
                    <FaPlus className='text-gray-400 hover:text-gray-600 text-lg' />}
                </span>
              </button>
            </h3>
            {filterExpand == 2 &&
              <ul className='ml-5 list-disc text-sm '>
                <li className='py-1'>Materials: Mahogany Wood, Cane & Zinc Pulls</li>
                <li className='py-1'>Finish: Charcoal Navy</li>
                <li className='py-1'>Drawer Glide Type: 2, Hafele Undermount drawer slide mechanism.</li>
                <li className='py-1'>Shelving Type: 2, fixed</li>


              </ul>
            }
          </div>
          <div className='w-full'>
            <h3 className='py-4 border-t border-gray-300'>
              <button className='flex w-full items-center justify-between cursor-pointer'
                onClick={() => setFilterExpand(filterExpand == 3 ? 0 : 3)}>

                <span className=' font-medium text-[#1C1C1C]'>Care Information</span>
                <span>
                  {filterExpand == 3 ?
                    <FaMinus className='text-gray-400 hover:text-gray-600 text-lg' /> :
                    <FaPlus className='text-gray-400 hover:text-gray-600 text-lg' />}
                </span>
              </button>
            </h3>
            {filterExpand == 3 &&
              <ul className='ml-5 list-disc text-sm '>
                <li className='py-1'>Care Instructions: Do not expose to direct sunlight. Dust of regularly.</li>

              </ul>
            }
          </div>

          <div className='w-full'>
            <h3 className='py-4 border-t border-gray-300'>
              <button className='flex w-full items-center justify-between cursor-pointer'
                onClick={() => setFilterExpand(filterExpand == 4 ? 0 : 4)}>

                <span className=' font-medium text-[#1C1C1C]'>Shipping & Returns</span>
                <span>
                  {filterExpand == 4 ?
                    <FaMinus className='text-gray-400 hover:text-gray-600 text-lg' /> :
                    <FaPlus className='text-gray-400 hover:text-gray-600 text-lg' />}
                </span>
              </button>
            </h3>
            {filterExpand == 4 &&
              <div className=' text-sm '>
                <p>Shipping:</p>
                <ul className='ml-5 list-disc'>
                  <li className='py-1'>View <span className='underline'>Shipping Rate Chart.</span></li>
                  <li className='py-1'>Unfortunately, we do not currently ship to Alaska, Hawaii, U.S. territories, or any countries outside of the U.S. McGee & Co.</li>
                  <li className='py-1'>Please contact support@mcgeeandco.com for any questions.</li>
                  <li className='py-1'></li>
                </ul>
                <br />
                <p>Returns:</p>
                <ul className='ml-5 list-disc'>
                  <li className='py-1'>View full Return Policy. <span className='underline'>Return Policy.</span></li>
                  <li className='py-1'>Most home decor items can be returned within 30 days of delivery for a full refund. (Excludes vintage, custom, made-to-order, swatches, rugs, and lighting — see below.) </li>
                  <li className='py-1'>Rugs, lighting, and non-custom furniture can be returned within 30 days of delivery, subject to a 15% restocking fee.</li>
                  <li className='py-1'>Custom upholstery, made-to-order items, vintage pieces, swatches, and clearance items (priced ending in $.99) are Final Sale  and cannot be returned or exchanged.</li>
                  <li className='py-1'>Our items are carefully inspected prior to shipment, but damages do happen, and we ask that you inspect your pieces upon receipt and notify us of any damage within 48 hours; our team will promptly work on a replacement.</li>
                </ul>
                <br />
                <p>Lead Times & Backordered Dates: </p>
                <ul className='ml-5 list-disc'>
                  <li className='py-1'>Please note, all backorder dates are subject to change. If an item is backordered, this will also be noted on the product page and during the checkout process. </li>
                  <li className='py-1'>Lead times vary by product and are listed on each product page above the “Add to Cart” button. </li>
                </ul>
                <br />

              </div>
            }
          </div>
          <hr className='text-slate-300' />
          <p className='text-sm'>SKU: MFRN3562-NVY-54</p>

        </aside>
      </div>
      <hr className='text-slate-300' />
      <div className='lg:mx-[50px] mx-[20px] py-10'>
        <h2 className='text-[32px] text-center lg:py-5'>Related Products</h2>
        <div className='overflow-x-auto scrollbar-none pb-3'>
          <div className='flex lg:gap-5 gap-2 px-4 pt-5 min-w-max'>
            <Link to={'/collections/all-living-room/products/antoinette-coffee-table-ottoman'} className='group relative overflow-hidden rounded-sm pb-10 min-w-[200px] lg:min-w-[350px]'>
            <div className='relative bg-[url(/Images/imgi_2_CatNav_Fall_NewArrivals.jpg)] bg-cover bg-center'>
              <img src='/Images/imgi_34_Hayward_Console.jpg' className='cursor-pointer w-full h-[300px]  object-cover transition duration-300 opacity-0 group-hover:opacity-100' />
              <div className='absolute  top-4 left-4 flex gap-2 text-[11px]'>
                <button className='bg-[#ECEAE2] py-1 px-2 rounded-sm'>Curated by Shea</button>
                <button className='bg-[#ECEAE2] py-1 px-2 rounded-sm'>New</button>
              </div>
              <button className='absolute bottom-4 left-5 cursor-pointer mx-auto w-[90%]  bg-white px-4 py-3 text-sm font-medium text-black opacity-0 transition duration-300 group-hover:opacity-100'>Add to Cart</button>
            </div>
            <h2 className='cursor-pointer mt-3'>Hayward Console</h2>
            <p>From $2,198.00</p>
          </Link>
          <div className='group relative overflow-hidden rounded-sm pb-10 min-w-[200px] lg:min-w-[350px]'>
            <div className='relative bg-[url(/Images/imgi_35_studiomcgee-Fall.jpg)] bg-cover bg-center'>
              <img src='/Images/imgi_36_Hayward_Coffee_Table.jpg' className='cursor-pointer w-full h-[300px] object-cover transition duration-300 opacity-0 group-hover:opacity-100' />
              <div className='absolute  top-4 left-4 flex gap-2 text-[11px]'>
                <button className='bg-[#ECEAE2] py-1 px-2 rounded-sm'>Curated by Shea</button>
                <button className='bg-[#ECEAE2] py-1 px-2 rounded-sm'>New</button>
              </div>
              <button className='absolute bottom-4 left-5 cursor-pointer mx-auto w-[90%]  bg-white px-4 py-3 text-sm font-medium text-black opacity-0 transition duration-300 group-hover:opacity-100'>Add to Cart</button>
            </div>
            <h2 className='cursor-pointer mt-3'>Hayward Coffee Table</h2>
            <p>From $2,298.00</p>
          </div>
          <div className='group relative overflow-hidden rounded-sm pb-10 min-w-[200px] lg:min-w-[350px]'>
            <div className='relative bg-[url(/Images/imgi_37_Lockwood_Console-MFRN3589-ENE-OS-MAIN-T.jpg)] bg-cover bg-center'>
              <img src='/Images/imgi_38_20260618_SS_Furniture_Decor_002-T.jpg' className='cursor-pointer w-full h-[300px]  object-cover transition duration-300 opacity-0 group-hover:opacity-100' />
              <div className='absolute  top-4 left-4 flex gap-2 text-[11px]'>
                {/* <button className='bg-[#ECEAE2] py-1 px-2 rounded-sm'>Curated by Shea</button> */}
                <button className='bg-[#ECEAE2] py-1 px-2 rounded-sm'>New</button>
              </div>
              <button className='absolute bottom-4 left-5 cursor-pointer mx-auto w-[90%]  bg-white px-4 py-3 text-sm font-medium text-black opacity-0 transition duration-300 group-hover:opacity-100'>Add to Cart</button>
            </div>
            <h2 className='cursor-pointer mt-3'>Lockwood Round Side Table</h2>
            <p>From $698.00</p>
          </div>
          <div className='group relative overflow-hidden rounded-sm pb-10 min-w-[200px] lg:min-w-[350px]'>
            <div className='relative bg-[url(/Images/imgi_39_20260618_SS_Furniture_Decor_004-T.jpg)] bg-cover bg-center'>
              <img src='/Images/imgi_40_Lockwood_Side_Table-MFRN3569-ENE-22-MAIN-T.jpg' className='cursor-pointer w-full h-[300px]  object-cover transition duration-300 opacity-0 group-hover:opacity-100' />
              <div className='absolute  top-4 left-4 flex gap-2 text-[11px]'>
                {/* <button className='bg-[#ECEAE2] py-1 px-2 rounded-sm'>Curated by Shea</button> */}
                <button className='bg-[#ECEAE2] py-1 px-2 rounded-sm'>New</button>
              </div>
              <button className='absolute bottom-4 left-5 cursor-pointer mx-auto w-[90%]  bg-white px-4 py-3 text-sm font-medium text-black opacity-0 transition duration-300 group-hover:opacity-100'>Add to Cart</button>
            </div>
            <h2 className='cursor-pointer mt-3'>Lockwood Console</h2>
            <p>From $1,198.00</p>
          </div>
          <div className='group relative overflow-hidden rounded-sm pb-10 min-w-[200px] lg:min-w-[350px]'>
            <div className='relative bg-[url(/Images/imgi_41_Heathcliff_Coffee_Table-MFRN3565-WAL-OS-MAIN-T.jpg)] bg-cover bg-center'>
              <img src='/Images/imgi_42_Heathcliff_Coffee_Table-MFRN3565-WAL-OS-D2-T.jpg' className='cursor-pointer w-full h-[300px]  object-cover transition duration-300 opacity-0 group-hover:opacity-100' />
              <div className='absolute  top-4 left-4 flex gap-2 text-[11px]'>
                {/* <button className='bg-[#ECEAE2] py-1 px-2 rounded-sm'>Curated by Shea</button> */}
                <button className='bg-[#ECEAE2] py-1 px-2 rounded-sm'>New</button>
              </div>
              <button className='absolute bottom-4 left-5 cursor-pointer mx-auto w-[90%]  bg-white px-4 py-3 text-sm font-medium text-black opacity-0 transition duration-300 group-hover:opacity-100'>Add to Cart</button>
            </div>
            <h2 className='cursor-pointer mt-3'>Heathcliff Coffee Table</h2>
            <p>From $1,998.00</p>
          </div>
          <div className='group relative overflow-hidden rounded-sm pb-10 min-w-[200px] lg:min-w-[350px]'>
            <div className='relative bg-[url(/Images/imgi_43_Latimer_Storage_Bench-MFRN3524-OIS-OS-MAIN-T.jpg)] bg-cover bg-center'>
              <img src='/Images/imgi_44_Latimer_Storage_Bench-MFRN3524-OIS-OS-D2-T.jpg' className='cursor-pointer w-full h-[300px]  object-cover transition duration-300 opacity-0 group-hover:opacity-100' />
              <div className='absolute  top-4 left-4 flex gap-2 text-[11px]'>
                {/* <button className='bg-[#ECEAE2] py-1 px-2 rounded-sm'>Curated by Shea</button> */}
                <button className='bg-[#ECEAE2] py-1 px-2 rounded-sm'>New</button>
              </div>
              <button className='absolute bottom-4 left-5 cursor-pointer mx-auto w-[90%]  bg-white px-4 py-3 text-sm font-medium text-black opacity-0 transition duration-300 group-hover:opacity-100'>Add to Cart</button>
            </div>
            <h2 className='cursor-pointer mt-3'>Latimer Storage Bench</h2>
            <p>From $1,198.00</p>
          </div>
         

          </div>
        </div>
      </div>
    </section>
  )
}
