import React from 'react'
import { FaInstagram } from "react-icons/fa";
import { LuMusic2 } from "react-icons/lu";
import { FaPinterest } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";


export default function Footer() {
    return (
        <footer className='bg-[#F8F7F4]'>
            <div className='lg:px-[150px] lg:py-[30px] py-5 px-4 flex lg:justify-between lg:flex-row flex-col lg:gap-0 gap-5'>
                <div className='flex flex-col items-center justify-center text-center'>
                    <img src='Images/imgi_38_Rewards.svg' width={'32px'} height={'32px'} className='mb-3' alt='Img1' />
                    <h3 className='mb-3 text-lg'>McGee Rewards</h3>
                    <p className='text-sm'>Earn points on every purchase<br /> when you <span className='underline'>join for free.</span>
                    </p>
                </div>
                <div className='flex flex-col items-center justify-center text-center lg:pt-0 pt-5'>
                    <img src='Images/imgi_39_DesignedToLast.svg' width={'32px'} height={'32px'} className='mb-3' />
                    <h3 className='mb-3'>Designed to Last</h3>
                    <p className='text-sm'>We select every piece in <span className='underline'>our<br /> collection</span> to grow with your home.</p>
                </div>
                <div className='flex flex-col items-center justify-center text-center lg:pt-0 pt-5'>
                    <img src='Images/imgi_40_DesignerTrade.svg' width={'32px'} height={'32px'} className='mb-3' />
                    <h3 className='mb-3'>Designer Trade Program</h3>
                    <p className='text-sm'>We love working with fellow design<br /> professionals.<span className='underline'>Apply today.</span> </p>
                </div>
            </div>
            <hr className='text-slate-300' />
            <div className='lg:py-[50px] lg:px-[55px] py-[40px] px-[20px] flex justify-between lg:flex-row flex-col '>
                <div className='flex flex-col lg:gap-5 gap-3'>
                    <h2 className='text-lg lg:font-normal font-light'>Become a McGee VIP</h2>
                    <p className='lg:text-base text-sm lg:pb-0 pb-4'>Get early access to sales, exclusive offers and more when you<br /> sign up for our newsletter.</p>
                    <form className='flex'>
                        <input placeholder='Email Address' type='email' className='bg-white border border-slate-300 lg:w-[350px] w-[180px] lg:p-[10px_20px] p-[5px_10px] '></input>
                        <button className='bg-black text-white text-sm lg:p-[10px_20px] p-[5px_10px] font-medium cursor-pointer'>SIGN UP</button>
                    </form>
                    <p className='text-[11px]'>You agree to our <span className='underline cursor-pointer'>Privacy Policy</span> and <span className='underline cursor-pointer'>Terms of Service</span>.</p>
                    <figure className='flex justify-between text-xl lg:pt-0 pt-5'>
                        <FaInstagram className='cursor-pointer' />
                        <LuMusic2 className='cursor-pointer' />
                        <FaPinterest className='cursor-pointer' />
                        <FaFacebookF className='cursor-pointer' />
                        <FaYoutube className='cursor-pointer' />
                        <FaLinkedin className='cursor-pointer' />
                    </figure>
                </div>
                <div className='lg:block hidden'>
                    <ul className='text-sm flex flex-col gap-4'>
                        <li className='text-slate-800 mb-2'>Company</li>
                        <li className='cursor-pointer hover:font-medium'>About Us</li>
                        <li className='cursor-pointer hover:font-medium'>Stores</li>
                        <li className='cursor-pointer hover:font-medium'>Careers</li>
                        <li className='cursor-pointer hover:font-medium'>Accessibility</li>
                        <li className='cursor-pointer hover:font-medium'>Terms of Service</li>
                        <li className='cursor-pointer hover:font-medium'>Privacy Policy</li>
                        <li className='cursor-pointer hover:font-medium'>California Privacy Notice</li>
                        <li className='cursor-pointer hover:font-medium'>Your Privacy Choices</li>
                    </ul>
                </div>
                <div className='lg:block hidden'>
                    <ul className='text-sm flex flex-col gap-4'>
                        <li className='text-slate-800 mb-2'>Customer Service</li>
                        <li className='cursor-pointer hover:font-medium'>Help Center</li>
                        <li className='cursor-pointer hover:font-medium'>Track Your Order</li>
                        <li className='cursor-pointer hover:font-medium'>Shipping & Returns</li>
                        <li className='cursor-pointer hover:font-medium'>Contact Us</li>
                        <li className='cursor-pointer hover:font-medium'>Gift Card Balance</li>
                    </ul>
                </div>
                <div className='lg:block hidden'>
                    <ul className='text-sm flex flex-col gap-4'>
                        <li className='text-slate-800 mb-2'>Resources</li>
                        <li className='cursor-pointer hover:font-medium'>Request Swatches</li>
                        <li className='cursor-pointer hover:font-medium'>Artwork Guide</li>
                        <li className='cursor-pointer hover:font-medium'>Fabric Guide</li>
                        <li className='cursor-pointer hover:font-medium'>Fabric Care Guide</li>
                        <li className='cursor-pointer hover:font-medium'>Rug Guide</li>
                        <li className='cursor-pointer hover:font-medium'>Pillow Guide</li>
                        <li className='cursor-pointer hover:font-medium'>Wallpaper Guide</li>
                        <li className='cursor-pointer hover:font-medium'>Catalogue Request</li>
                    </ul>
                </div>
                <div className='lg:block hidden'>
                    <ul className='text-sm flex flex-col gap-4'>
                        <li className='text-slate-800 mb-2'>Shop</li>
                        <li className='cursor-pointer hover:font-medium'>Designer Trade</li>
                        <li className='cursor-pointer hover:font-medium'>Rewards</li>
                        <li className='cursor-pointer hover:font-medium'>Reviews</li>
                        <li className='cursor-pointer hover:font-medium'>Contact Us</li>
                        <li className='cursor-pointer hover:font-medium'>Gift Cards</li>
                    </ul>
                </div>
            </div>
            <div className='lg:py-[50px] lg:px-[55px] py-[40px] px-[20px]'>
                <img src='Images/imgi_228_SM_McGee_Co-Logo.png' width='300px'/>
                <p className='text-[11px] mt-5'>© 2026 - McGee & Co. All Rights Reserved | Privacy Policy | Terms & Conditions</p>
            </div>
        </footer>
    )
}
