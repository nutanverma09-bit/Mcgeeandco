import React, { useState } from 'react'
import { GoSearch } from "react-icons/go";
import { FiUser } from "react-icons/fi";
import { GoHeart } from "react-icons/go";
import { BsHandbag } from "react-icons/bs";
import { IoMdClose } from "react-icons/io";
import { MdKeyboardArrowRight } from "react-icons/md";
import { RxHamburgerMenu } from "react-icons/rx";
import { FaInstagram } from "react-icons/fa";
import { LuMusic2 } from "react-icons/lu";
import { FaPinterest } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { Link } from 'react-router';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';


export default function Header() {

    let [search, setSearch] = useState(false)
    let [mobMenu, setMobMenu] = useState(false)
    let [showHeader, setShowHeader] = useState(true)    

    return (
        <header className={`relative `}  >
            <div className='absolute bg-[#F8F7F3] lg:-bottom-70 -bottom-50 lg:right-6 right-3 p-2 rounded-full cursor-pointer lg:hover:scale-[1.2] z-80'>
                <img src='/Images/imgi_51_a458c559f30c7c74d75c45b2e463e1fc.png' width={'40px'} height={'38px'} className='bg-[#F8F7F3] ' />
            </div>

            <Swiper
                direction='vertical'
                slidesPerView={1}
                autoplay={{ delay: 2500, disableOnInteraction: false }}
                slidesPerView='auto'
                modules={[Autoplay]}
                loop={true}
                className='w-full h-[50px] '
            >
                <SwiperSlide className='bg-[#925A49] px-[40px]  text-center text-white lg:text-sm text-xs lg:pt-3 pt-4'>
                    <p>The Summer Collection <span className='underline cursor-pointer'>Shop New Arrival</span></p>
                </SwiperSlide>
                <SwiperSlide className='bg-[#98A9B8] px-[50px] py-3 text-center text-white lg:text-sm text-xs'>
                    <p>Design Your Outdoor Retreat <span className='underline cursor-pointer'>Shop Outdoor</span></p>
                </SwiperSlide>
                <SwiperSlide className='bg-[#F3EEE0] px-[50px] py-3 text-center lg:text-sm text-xs'>
                    <p>Join Our Designer Trade Program <span className='underline cursor-pointer'>Discover Exclusive Benefits</span></p>
                </SwiperSlide>
            </Swiper>


            <div className='justify-end align-center text-sm bg-[#f8f7f3] gap-5 lg:flex hidden'>
                <ul className='flex gap-6 py-3'>
                    <li className='cursor-pointer hover:underline'>Rewards</li>
                    <li className='cursor-pointer hover:underline'>Designer Trade</li>
                    <li className='cursor-pointer hover:underline'>Gift Card</li>
                    <li className='cursor-pointer hover:underline'>Shop By Room</li>
                </ul>
                <button className='bg-[#eceae2] px-5 cursor-pointer'>
                    <img src='/Images/download.svg' />
                </button>
            </div>
            <div className='lg:hidden'>
                <RxHamburgerMenu className='sm:hidden block text-xl relative left-5 top-2'
                        onClick={() => setMobMenu(true)} />
                <div className={`${ mobMenu ? 'left-0' : '-left-200' } w-full h-[100vh] bg-black/50 absolute top-0 z-50`}>
                    <nav className={`lg:hidden pl-6 py-5 w-[260px] sm:w-[300px] h-[450px] bg-white `}>
                        <div className='bg-white pb-5'>
                            <IoMdClose className='text-xl'
                                onClick={() => setMobMenu(false)} />
                        </div>

                        <ul className='py-5 sm:h-[350px] h-[330px] overflow-y-auto  '>
                            <li className='cursor-pointer border-b-1 border-slate-300 py-3 mr-6 flex justify-between items-center'>New! <MdKeyboardArrowRight /> </li>
                            <li className='cursor-pointer border-b-1 border-slate-300 py-3 mr-6 flex justify-between items-center'>Best Sellers <MdKeyboardArrowRight /> </li>
                            <li className='cursor-pointer border-b-1 border-slate-300 py-3 mr-6 flex justify-between items-center'>Furniture <MdKeyboardArrowRight /> </li>
                            <li className='cursor-pointer border-b-1 border-slate-300 py-3 mr-6 flex justify-between items-center'>Outdoor <MdKeyboardArrowRight /> </li>
                            <li className='cursor-pointer border-b-1 border-slate-300 py-3 mr-6 flex justify-between items-center'>Lighting <MdKeyboardArrowRight /> </li>
                            <li className='cursor-pointer border-b-1 border-slate-300 py-3 mr-6 flex justify-between items-center'>Rugs <MdKeyboardArrowRight /> </li>
                            <li className='cursor-pointer border-b-1 border-slate-300 py-3 mr-6 flex justify-between items-center'>Decor & Pillows <MdKeyboardArrowRight /> </li>
                            <li className='cursor-pointer border-b-1 border-slate-300 py-3 mr-6 flex justify-between items-center'>Wall Decor <MdKeyboardArrowRight /> </li>
                            <li className='cursor-pointer border-b-1 border-slate-300 py-3 mr-6 flex justify-between items-center'>Bed & Bath <MdKeyboardArrowRight /> </li>
                            <li className='cursor-pointer border-b-1 border-slate-300 py-3 mr-6 flex justify-between items-center'>Kitchen & Dining <MdKeyboardArrowRight /> </li>
                            <li className='cursor-pointer border-b-1 border-slate-300 py-3 mr-6 flex justify-between items-center'>Kids <MdKeyboardArrowRight /> </li>
                            <li className='text-[#ca462a] cursor-pointer py-3 mr-6 flex justify-between items-center'>Clearance <MdKeyboardArrowRight /> </li>
                            <li className='py-2 pt-2'>Rewards</li>
                            <li className='py-2'>Designer Trade</li>
                            <li className='py-2'>Gift Card</li>
                            <li className='py-2'>Shop By Room</li>
                            <li className='flex pt-6 mr-6 justify-between text-xl '>
                                <FaInstagram />
                                <LuMusic2 />
                                <FaPinterest />
                                <FaFacebookF />
                                <FaYoutube />
                                <FaLinkedin />
                            </li>
                            <li className='py-6 pb-11 mr-6'>
                                <img src='/Images/imgi_51_SM_Button_Mobile.webp' />
                            </li>
                        </ul>
                        <div className='flex gap-3 items-center py-2 pt-2 bg-white sm:hidden'>
                            <FiUser className='text-xl' />
                            <h2>Login / Sign Up</h2>
                        </div>
                    </nav>

                </div>

            </div>


            <div className='flex justify-between py-5 lg:px-[50px] px-5'>

                <div className='flex align-center gap-3'>
                    <button className='cursor-pointer flex gap-4' >
                        <RxHamburgerMenu className='lg:hidden sm:block hidden text-xl' onClick={() => setMobMenu(true)} />
                        <GoSearch className='text-xl font-light' onClick={() => setSearch(!search)} />
                    </button>
                    <h2 className='text-sm lg:block hidden '>SEARCH</h2>
                </div>
                <figure >
                    <img src='/Images/imgi_1_mcgee-logo.png ' width={186} height={90} className='lg:p-0 px-4' />
                </figure>
                <div className='flex gap-5 text-xl'>
                    <FiUser className='sm:block hidden' />
                    <GoHeart className='sm:block hidden' />
                    <BsHandbag />
                </div>
            </div>
            <hr className='text-gray-300' />
            <nav className=''>
                <ul className='lg:flex justify-between px-[50px]  text-[#1c1c1c] text-sm hidden'>
                    <li className='cursor-pointer border-b-2 border-white hover:border-black py-5'>New!</li>
                    <li className='cursor-pointer border-b-2 border-white hover:border-black py-5'>Best Sellers</li>
                    <li className='cursor-pointer border-b-2 border-white hover:border-black py-5'>Furniture</li>
                    <li className='cursor-pointer border-b-2 border-white hover:border-black py-5'>Outdoor</li>
                    <li className='cursor-pointer border-b-2 border-white hover:border-black py-5'>Lighting</li>
                    <li className='cursor-pointer border-b-2 border-white hover:border-black py-5'>Rugs</li>
                    <li className='cursor-pointer border-b-2 border-white hover:border-black py-5'>Decor & Pillows</li>
                    <li className='cursor-pointer border-b-2 border-white hover:border-black py-5'>Wall Decor</li>
                    <li className='cursor-pointer border-b-2 border-white hover:border-black py-5'>Bed & Bath</li>
                    <li className='cursor-pointer border-b-2 border-white hover:border-black py-5'>Kitchen & Dining</li>
                    <li className='cursor-pointer border-b-2 border-white hover:border-black py-5'>Kids</li>
                    <li className='text-[#ca462a] cursor-pointer border-b-2 border-white hover:border-black py-5'>Clearance</li>
                </ul>
                <ul className='lg:hidden justify-between px-[20px] py-[10px] flex gap-2 text-[#1c1c1c] text-sm min-w-[280px] overflow-x-auto scrollbar-none'>
                    <li className='bg-[#ECEAE2] p-[4px_8px] rounded-lg'>Bedrooms</li>
                    <li className='bg-[#ECEAE2] p-[4px_8px] rounded-lg'>Rugs</li>
                    <li className='bg-[#ECEAE2] p-[4px_8px] rounded-lg'>Furniture</li>
                    <li className='bg-[#ECEAE2] p-[4px_8px] rounded-lg'>Outdoor</li>
                    <li className='bg-[#ECEAE2] p-[4px_8px] rounded-lg'>Pillows</li>
                    <li className='bg-[#ECEAE2] p-[4px_8px] rounded-lg'>Rugs</li>
                    <li className='bg-[#ECEAE2] p-[4px_8px] rounded-lg'>Decor</li>
                    <li className='bg-[#ECEAE2] p-[4px_8px] rounded-lg'>Mirrors</li>
                    <li className='bg-[#ECEAE2] p-[4px_8px] rounded-lg'>Artworks</li>

                </ul>
            </nav>

            <hr className='text-gray-300' />

            <div className='py-4 bg-[#eceae2] mx-auto border-b border-slate-700  lg:w-full sm:overflow-x-auto sm:scrollbar-none'>
                <ul className='flex text-xs justify-center sm:min-w-[1050px] '>
                    <li className='px-6 sm:border-r font-medium'>Decor Orders $150+&nbsp;
                        <Link to={'/collections/all-living-room'} className='underline cursor-pointer'>Ship Free</Link >
                    </li>
                    <li className='px-6 font-medium border-r sm:block hidden'>Free Shipping on Selected Rugs&nbsp;
                        <span className='underline cursor-pointer'>Shop Now</span>
                    </li>
                    <li className='px-6 font-medium border-r sm:block hidden'>In Stock & In Style&nbsp;
                        <span className='underline cursor-pointer'>Shop Ready to Ship</span>
                    </li>
                    <li className='px-6 font-medium sm:block hidden'>Last Chance, Lasting Style&nbsp;
                        <span className='underline cursor-pointer'>Clearance</span>
                    </li>
                </ul>
            </div>
            <div className={`${search ? 'block' : 'hidden'} w-full h-[320px]  bg-black/50 lg:text-xl text-lg  border-t border-b border-gray-200 absolute left-0 bottom-[-15] `}>
                <div className='flex items-center bg-white py-2 lg:px-5 px-2 gap-3'>
                    <GoSearch className='lg:h-6 lg:w-6 h-5 w-5 shrink-0' />
                    <input placeholder='Search for...' className='h-10 flex-1 px-3 outline-none placeholder:text-gray-400' />
                    <IoMdClose className='lg:h-6 lg:w-6 h-5 w-5 cursor-pointer shrink-0' onClick={() => setSearch(false)} />
                </div>
                
            </div>
            


        </header>
    )
}
