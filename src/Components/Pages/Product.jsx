import React, { useState } from 'react'
import Breadcrumbs from '../Common/Breadcrumbs'
import { IoGrid } from "react-icons/io5";
import { BsGrid3X3GapFill } from "react-icons/bs";
import { IoIosArrowUp } from "react-icons/io";
import { IoIosArrowDown } from "react-icons/io";
import { Link } from 'react-router';


export default function Product() {
  let [sort, setSort] = useState("");
  let [filterExpand, setFilterExpand] = useState(0);


  return (
    <section>
      <Breadcrumbs title1='Furniture' title2='&nbsp;&nbsp;/&nbsp;&nbsp;All Living Room' />

      <div className='cursor-pointer bg-[#A48758] text-center text-white italic py-3 font-thin text-2xl'>
        <p>Free Shipping Sitewide on Orders $3,000+</p>
      </div>

      <div className='lg:p-3 lg:mx-[50px] mx-[20px] py-2 text-[#2C2C2C]'>
        <h1 className='lg:text-[48px] text-4xl py-5 mb-2'>All Living Room</h1>
        <div className='flex  gap-2 overflow-x-auto lg:scrollbar-none lg:pb-2 pb-[30px]'>
          <div className='flex flex-col gap-2 min-w-[150px]  sm:min-w-[220px]'>
            <img className='cursor-pointer w-full h-[180px] sm:h-[240px] object-cover' src='/Images/imgi_28_Car_Living_SofaSectionals_b8759199-a7be-4bb0-b1fc-bc7b0fccda25.jpg' alt='Sofas and Sectional' />
            <p className='cursor-pointer lg:text-base text-sm'>Sofas and Sectional</p>
          </div>
          <div className='flex flex-col gap-2 min-w-[150px] sm:min-w-[220px] '>
            <img className='cursor-pointer w-full h-[180px] sm:h-[240px] object-cover' src='/Images/imgi_29_Car_Living_AccentChairs_2973cccd-830b-4475-aee4-0acb786b8fe2.jpg' alt='Accent Chairs' />
            <p className='cursor-pointer lg:text-base text-sm'>Accent Chairs</p>
          </div>
          <div className='flex flex-col gap-2 min-w-[150px] sm:min-w-[220px] '>
            <img className='cursor-pointer w-full h-[180px] sm:h-[240px] object-cover' src='/Images/imgi_30_Car_Living_CoffeeTables.jpg' alt='Coffee Tables' />
            <p className='cursor-pointer lg:text-base text-sm'>Coffee Tables</p>
          </div>
          <div className='flex flex-col gap-2 min-w-[150px] sm:min-w-[220px] '>
            <img className='cursor-pointer w-full h-[180px] sm:h-[240px] object-cover' src='/Images/imgi_31_Car_Living_ConsolesSideboards.jpg' alt='Consols & Sideboards' />
            <p className='cursor-pointer lg:text-base text-sm'>Consols & Sideboards</p>
          </div>
          <div className='flex flex-col gap-2 min-w-[150px] sm:min-w-[220px] '>
            <img className='cursor-pointer w-full h-[180px] sm:h-[240px] object-cover' src='/Images/imgi_32_Car_Living_PoufsStoolsOttomans.jpg' alt='Ottomans & Stools' />
            <p className='cursor-pointer lg:text-base text-sm'>Ottomans & Stools</p>
          </div>
        </div>
      </div>
      <hr className='text-slate-400 lg:mt-10' />
      <div className='p-3 mx-[50px] justify-between align-center sm:flex hidden'>
        <figure className='flex gap-4 text-2xl'>
          <IoGrid className='cursor-pointer' />
          <BsGrid3X3GapFill className='cursor-pointer text-gray-500 hover:text-black' />
        </figure>
        <div>
          <p className='text-sm font-[#2C2C2C] mt-1'>385 products</p>
        </div>
        <div className='flex items-baseline gap-[100px]'>
          <select name='' id='' className='flex w-[80px] text-sm text-[#8E8A8A] p-1 font-medium cursor-pointer focus:none'
            onChange={(e) => setSort(e.target.value)}>
            <option value="">Sort By</option>
            <option value="1">Name : A to Z</option>
            <option value="2">Name : Z to A</option>
            <option value="3">Price : Low to High</option>
            <option value="4">Price : High to Low</option>
            <option value="">Discounted Price : Low to High</option>
            <option value="">Discounted Price : High to Low</option>
          </select>
        </div>
      </div>
      <div className='sm:hidden px-5'>
        Filter
      </div>
      <hr className='text-slate-400' />

      <div className='flex gap-5 sm:mx-[50px]  lg:py-15 py-7 max-h-[140vh]'>
        <aside className='lg:block w-[20%] hidden'>
          <div className='w-full'>
            <h3 className='py-6 border-b border-gray-300'>
              <button className='flex w-full items-center justify-between cursor-pointer'
                onClick={() => setFilterExpand(filterExpand == 1 ? 0 : 1)}>

                <span className=' font-medium text-[#1C1C1C]'>Product Type</span>
                <span>
                  {filterExpand == 1 ?
                    <IoIosArrowUp className='text-gray-400 hover:text-gray-600 text-lg' /> :
                    <IoIosArrowDown className='text-gray-400 hover:text-gray-600 text-lg' />}
                </span>
              </button>
            </h3>
            {filterExpand == 1 &&
              <ul className='mt-3'>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Benches (25)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Bookcases & Cabinets (20)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Coffee & Side Tables (98)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Consoles & Sideboards (55)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Desks (1)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Dining Chairs (2)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Dining Tables (1)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Dressers (1)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Lounge Chairs (74)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Outdoor Coffee & Side Tables (7)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Poufs, Stools & Ottomans (38)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Sofas (63)</li>
              </ul>
            }

          </div>
          <div className='w-full'>
            <h3 className='py-6 border-b border-gray-300'>
              <button className='flex w-full items-center justify-between cursor-pointer'
                onClick={() => setFilterExpand(filterExpand == 2 ? 0 : 2)}>

                <span className=' font-medium text-[#1C1C1C]'>Availability</span>
                <span>
                  {filterExpand == 2 ?
                    <IoIosArrowUp className='text-gray-400 hover:text-gray-600 text-lg' /> :
                    <IoIosArrowDown className='text-gray-400 hover:text-gray-600 text-lg' />}
                </span>
              </button>
            </h3>
            {filterExpand == 2 &&
              <div className='mt-3 flex gap-3 text-gray-600 hover:text-black cursor-pointer'>
                <input type='checkbox' className='switch' value='1'></input>
                <label>In Stock Only</label>

              </div>
            }

          </div>
          <div className='w-full'>
            <h3 className='py-6 border-b border-gray-300'>
              <button className='flex w-full items-center justify-between cursor-pointer'
                onClick={() => setFilterExpand(filterExpand == 3 ? 0 : 3)}>

                <span className=' font-medium text-[#1C1C1C]'>Product Type</span>
                <span>
                  {filterExpand == 3 ?
                    <IoIosArrowUp className='text-gray-400 hover:text-gray-600 text-lg' /> :
                    <IoIosArrowDown className='text-gray-400 hover:text-gray-600 text-lg' />}
                </span>
              </button>
            </h3>
            {filterExpand == 3 &&
              <div className='mt-3'>
                <label
                  htmlFor="minmax-range"
                  className=" mb-2.5 text-heading"
                >
                  Price
                </label>
                <input
                  id="minmax-range"
                  type="range"
                  min={0}
                  max={27022}
                  defaultValue={5}
                  className="w-full h-2 bg-neutral-quaternary rounded-full cursor-pointer"
                />
              </div>
            }

          </div>
          <div className='w-full'>
            <h3 className='py-6 border-b border-gray-300'>
              <button className='flex w-full items-center justify-between cursor-pointer'
                onClick={() => setFilterExpand(filterExpand == 4 ? 0 : 4)}>

                <span className=' font-medium text-[#1C1C1C]'>Fabric</span>
                <span>
                  {filterExpand == 4 ?
                    <IoIosArrowUp className='text-gray-400 hover:text-gray-600 text-lg' /> :
                    <IoIosArrowDown className='text-gray-400 hover:text-gray-600 text-lg' />}
                </span>
              </button>
            </h3>
            {filterExpand == 4 &&
              <ul className='mt-3'>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Belgian Linen (72)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Crypton (96)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Leather (35)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Linen (94)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Octavia Floral (1)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Perennials (72)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Velvet (76)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Wovens (24)</li>
              </ul>
            }

          </div>
          <div className='w-full'>
            <h3 className='py-6 border-b border-gray-300'>
              <button className='flex w-full items-center justify-between cursor-pointer'
                onClick={() => setFilterExpand(filterExpand == 5 ? 0 : 5)}>

                <span className=' font-medium text-[#1C1C1C]'>Finish</span>
                <span>
                  {filterExpand == 5 ?
                    <IoIosArrowUp className='text-gray-400 hover:text-gray-600 text-lg' /> :
                    <IoIosArrowDown className='text-gray-400 hover:text-gray-600 text-lg' />}
                </span>
              </button>
            </h3>
            {filterExpand == 5 &&
              <ul className='mt-3'>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Aged Black Pine (1)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Ashen Oak (1)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Black (3)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Black & White (1)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Black Marble (3)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Brown (1)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Cream Marble (1)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Cream Powder Coat (1)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Dark Carbon (1)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Distressed Black (1)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Distressed Graphite (1)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Drifted Oak & Black (2)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Ebony (1)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Ebony Rustic Wormwood Oak (2)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Light Beige (1)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Light Oak & Black (1)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Modern Velvet Loden (1)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Natural (2)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Palmero Drift (1)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Polished White Marble (1)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Polished White Marble & Brushed Brass (1)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Powder Black & Bluestone (1)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Raw Black (1)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>River Gray Marble (1)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Rustic Natural (1)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Rustic Wormwood Oak (2)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Sahara Faux Marble (1)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Sandy Acacia (1)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Sandy Gray (1)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Seasoned Brown Acacia (1)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Sheepskin Camel (1)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Sheepskin Natural (1)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Slate (1)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Toasted Oak (1)</li>

              </ul>
            }

          </div>
          <div className='w-full'>
            <h3 className='py-6 border-b border-gray-300'>
              <button className='flex w-full items-center justify-between cursor-pointer'
                onClick={() => setFilterExpand(filterExpand == 6 ? 0 : 6)}>

                <span className=' font-medium text-[#1C1C1C]'>Size</span>
                <span>
                  {filterExpand == 6 ?
                    <IoIosArrowUp className='text-gray-400 hover:text-gray-600 text-lg' /> :
                    <IoIosArrowDown className='text-gray-400 hover:text-gray-600 text-lg' />}
                </span>
              </button>
            </h3>
            {filterExpand == 6 &&
              <ul className='mt-3'>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Small (11)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Medium (1)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Large (11)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Queen (3)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>King (3)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>22" (1)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>30" - 39" (4)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>40" - 49" (6)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>45" (1)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>50" - 59" (3)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>60" - 69" (3)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>70" - 79" (8)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>80" - 89" (10)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>85" (2)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>90" - 99" (6)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>90.5" (1)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>121" (1)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>132" (1)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>157" (1)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>100"+ (7)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>One Size (157)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Set (1)</li>


              </ul>
            }

          </div>
          <div className='w-full'>
            <h3 className='py-6 border-b border-gray-300'>
              <button className='flex w-full items-center justify-between cursor-pointer'
                onClick={() => setFilterExpand(filterExpand == 7 ? 0 : 7)}>

                <span className=' font-medium text-[#1C1C1C]'>Configuration</span>
                <span>
                  {filterExpand == 7 ?
                    <IoIosArrowUp className='text-gray-400 hover:text-gray-600 text-lg' /> :
                    <IoIosArrowDown className='text-gray-400 hover:text-gray-600 text-lg' />}
                </span>
              </button>
            </h3>
            {filterExpand == 7 &&
              <ul className='mt-3'>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Left (6)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Right (6)</li>
              </ul>
            }

          </div>
          <div className='w-full'>
            <h3 className='py-6 border-b border-gray-300'>
              <button className='flex w-full items-center justify-between cursor-pointer'
                onClick={() => setFilterExpand(filterExpand == 8 ? 0 : 8)}>

                <span className=' font-medium text-[#1C1C1C]'>Color</span>
                <span>
                  {filterExpand == 8 ?
                    <IoIosArrowUp className='text-gray-400 hover:text-gray-600 text-lg' /> :
                    <IoIosArrowDown className='text-gray-400 hover:text-gray-600 text-lg' />}
                </span>
              </button>
            </h3>
            {filterExpand == 8 &&
              <ul className='mt-3'>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Green (5)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Brown (96)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Almond (35)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Black (94)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Camel Suede (1)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>White (72)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Beige (76)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Coffee (24)</li>
              </ul>
            }

          </div>
          <div className='w-full'>
            <h3 className='py-6 '>
              <button className='flex w-full items-center justify-between cursor-pointer'
                onClick={() => setFilterExpand(filterExpand == 9 ? 0 : 9)}>

                <span className=' font-medium text-[#1C1C1C]'>McGee Icons</span>
                <span>
                  {filterExpand == 9 ?
                    <IoIosArrowUp className='text-gray-400 hover:text-gray-600 text-lg' /> :
                    <IoIosArrowDown className='text-gray-400 hover:text-gray-600 text-lg' />}
                </span>
              </button>
            </h3>
            {filterExpand == 9 &&
              <ul className='mt-3'>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Dana Collection (2)</li>
                <li className={` flex gap-3 text-sm py-1 text-gray-600 hover:text-black cursor-pointer`}>Beacon Collection (2)</li>
              </ul>
            }

          </div>
        </aside>
        <div className='lg:w-[80%] w-full overflow-y-auto scrollbar-none'>

          <figure className='grid grid-cols-2 lg:gap-5 lg:gap-3 gap-2 px-4'>
            <Link to={'/collections/all-living-room/products/antoinette-coffee-table-ottoman'} className='group relative overflow-hidden rounded-sm sm:pb-10 pb-5'>
              <div className='relative bg-[url(/Images/imgi_2_CatNav_Fall_NewArrivals.jpg)] bg-cover bg-center'>
                <img src='/Images/imgi_34_Hayward_Console.jpg' className='cursor-pointer w-full transition duration-300 opacity-0 group-hover:opacity-100' />
                <div className='absolute lg:top-4 lg:left-4 top-2 left-2 flex gap-2 text-[11px]'>
                  <button className='bg-[#ECEAE2] py-1 px-2 rounded-sm '>Curated by Shea</button>
                  <button className='bg-[#ECEAE2] py-1 px-2 rounded-sm lg:block hidden lg:block hidden'>New</button>
                </div>
                <button className='lg:block hidden absolute bottom-4 left-5 cursor-pointer mx-auto w-[90%]  bg-white px-4 py-3 text-sm font-medium text-black opacity-0 transition duration-300 group-hover:opacity-100'>Add to Cart</button>
              </div>
              <h2 className='cursor-pointer mt-3 sm:text-base text-sm'>Hayward Console</h2>
              <p className='sm:text-base text-sm'>From $2,198.00</p>
            </Link>
            <div className='group relative overflow-hidden rounded-sm lg:pb-10 pb-5'>
              <div className='relative bg-[url(/Images/imgi_35_studiomcgee-Fall.jpg)] bg-cover bg-center'>
                <img src='/Images/imgi_36_Hayward_Coffee_Table.jpg' className='cursor-pointer w-full transition duration-300 opacity-0 group-hover:opacity-100' />
                <div className='absolute  lg:top-4 lg:left-4 top-2 left-2 flex gap-2 text-[11px]'>
                  <button className='bg-[#ECEAE2] py-1 px-2 rounded-sm'>Curated by Shea</button>
                  <button className='bg-[#ECEAE2] py-1 px-2 rounded-sm lg:block hidden'>New</button>
                </div>
                <button className='absolute lg:block hidden bottom-4 left-5 cursor-pointer mx-auto w-[90%]  bg-white px-4 py-3 text-sm font-medium text-black opacity-0 transition duration-300 group-hover:opacity-100'>Add to Cart</button>
              </div>
              <h2 className='cursor-pointer sm:text-base text-sm mt-3'>Hayward Coffee Table</h2>
              <p className='sm:text-base text-sm'>From $2,298.00</p>
            </div>
            <div className='group relative overflow-hidden rounded-sm lg:pb-10 pb-5'>
              <div className='relative bg-[url(/Images/imgi_37_Lockwood_Console-MFRN3589-ENE-OS-MAIN-T.jpg)] bg-cover bg-center'>
                <img src='/Images/imgi_38_20260618_SS_Furniture_Decor_002-T.jpg' className='cursor-pointer w-full transition duration-300 opacity-0 group-hover:opacity-100' />
                <div className='absolute  lg:top-4 lg:left-4 top-2 left-2 flex gap-2 text-[11px]'>
                  {/* <button className='bg-[#ECEAE2] py-1 px-2 rounded-sm'>Curated by Shea</button> */}
                  <button className='bg-[#ECEAE2] py-1 px-2 rounded-sm lg:block hidden'>New</button>
                </div>
                <button className='absolute lg:block hidden bottom-4 left-5 cursor-pointer mx-auto w-[90%]  bg-white px-4 py-3 text-sm font-medium text-black opacity-0 transition duration-300 group-hover:opacity-100'>Add to Cart</button>
              </div>
              <h2 className='cursor-pointer sm:text-base text-sm mt-3'>Lockwood Round Side Table</h2>
              <p className='sm:text-base text-sm'>From $698.00</p>
            </div>
            <div className='group relative overflow-hidden rounded-sm lg:pb-10 pb-5'>
              <div className='relative bg-[url(/Images/imgi_39_20260618_SS_Furniture_Decor_004-T.jpg)] bg-cover bg-center'>
                <img src='/Images/imgi_40_Lockwood_Side_Table-MFRN3569-ENE-22-MAIN-T.jpg' className='cursor-pointer w-full transition duration-300 opacity-0 group-hover:opacity-100' />
                <div className='absolute  lg:top-4 lg:left-4 top-2 left-2 flex gap-2 text-[11px]'>
                  {/* <button className='bg-[#ECEAE2] py-1 px-2 rounded-sm'>Curated by Shea</button> */}
                  <button className='bg-[#ECEAE2] py-1 px-2 rounded-sm lg:block hidden'>New</button>
                </div>
                <button className='absolute lg:block hidden bottom-4 left-5 cursor-pointer mx-auto w-[90%]  bg-white px-4 py-3 text-sm font-medium text-black opacity-0 transition duration-300 group-hover:opacity-100'>Add to Cart</button>
              </div>
              <h2 className='cursor-pointer sm:text-base text-sm mt-3'>Lockwood Console</h2>
              <p className='sm:text-base text-sm'>From $1,198.00</p>
            </div>
            <div className='group relative overflow-hidden rounded-sm lg:pb-10 pb-5'>
              <div className='relative bg-[url(/Images/imgi_41_Heathcliff_Coffee_Table-MFRN3565-WAL-OS-MAIN-T.jpg)] bg-cover bg-center'>
                <img src='/Images/imgi_42_Heathcliff_Coffee_Table-MFRN3565-WAL-OS-D2-T.jpg' className='cursor-pointer w-full transition duration-300 opacity-0 group-hover:opacity-100' />
                <div className='absolute  lg:top-4 lg:left-4 top-2 left-2 flex gap-2 text-[11px]'>
                  {/* <button className='bg-[#ECEAE2] py-1 px-2 rounded-sm'>Curated by Shea</button> */}
                  <button className='bg-[#ECEAE2] py-1 px-2 rounded-sm lg:block hidden'>New</button>
                </div>
                <button className='absolute lg:block hidden bottom-4 left-5 cursor-pointer mx-auto w-[90%]  bg-white px-4 py-3 text-sm font-medium text-black opacity-0 transition duration-300 group-hover:opacity-100'>Add to Cart</button>
              </div>
              <h2 className='cursor-pointer sm:text-base text-sm mt-3'>Heathcliff Coffee Table</h2>
              <p className='sm:text-base text-sm'>From $1,998.00</p>
            </div>
            <div className='group relative overflow-hidden rounded-sm lg:pb-10 pb-5'>
              <div className='relative bg-[url(/Images/imgi_43_Latimer_Storage_Bench-MFRN3524-OIS-OS-MAIN-T.jpg)] bg-cover bg-center'>
                <img src='/Images/imgi_44_Latimer_Storage_Bench-MFRN3524-OIS-OS-D2-T.jpg' className='cursor-pointer w-full transition duration-300 opacity-0 group-hover:opacity-100' />
                <div className='absolute  lg:top-4 lg:left-4 top-2 left-2 flex gap-2 text-[11px]'>
                  {/* <button className='bg-[#ECEAE2] py-1 px-2 rounded-sm'>Curated by Shea</button> */}
                  <button className='bg-[#ECEAE2] py-1 px-2 rounded-sm lg:block hidden'>New</button>
                </div>
                <button className='absolute lg:block hidden bottom-4 left-5 cursor-pointer mx-auto w-[90%]  bg-white px-4 py-3 text-sm font-medium text-black opacity-0 transition duration-300 group-hover:opacity-100'>Add to Cart</button>
              </div>
              <h2 className='cursor-pointer sm:text-base text-sm mt-3'>Latimer Storage Bench</h2>
              <p className='sm:text-base text-sm'>From $1,198.00</p>
            </div>
            <div className='group relative overflow-hidden rounded-sm lg:pb-10 pb-5'>
              <div className='relative bg-[url(/Images/imgi_45_studiomcgee-Summer-20260127-0118-T.jpg)] bg-cover bg-center'>
                <img src='/Images/imgi_46_AntoinetteCoffeeTableOttoman-MFRN3413-MLT-42-MAIN-T.jpg' className='cursor-pointer w-full transition duration-300 opacity-0 group-hover:opacity-100' />
                <div className='absolute  lg:top-4 lg:left-4 top-2 left-2 flex gap-2 text-[11px]'>
                  {/* <button className='bg-[#ECEAE2] py-1 px-2 rounded-sm'>Curated by Shea</button> */}
                  <button className='bg-[#ECEAE2] py-1 px-2 rounded-sm lg:block hidden'>New</button>
                </div>
                <button className='absolute lg:block hidden bottom-4 left-5 cursor-pointer mx-auto w-[90%]  bg-white px-4 py-3 text-sm font-medium text-black opacity-0 transition duration-300 group-hover:opacity-100'>Add to Cart</button>
              </div>
              <h2 className='cursor-pointer sm:text-base text-sm mt-3'>Etienne Lounge Chair</h2>
              <p className='sm:text-base text-sm'>From $1,298.00</p>
            </div>
            <div className='group relative overflow-hidden rounded-sm lg:pb-10 pb-5'>
              <div className='relative bg-[url(/Images/imgi_47_20260302_SS_Furniture_Decor_005-T.jpg)] bg-cover bg-center'>
                <img src='/Images/imgi_48_Beacon3-DoorSideboard-MFRN2588-EOK-OS-MAIN-T_7361aad6-e691-4000-ba9c-e7053ace5253.jpg' className='cursor-pointer w-full transition duration-300 opacity-0 group-hover:opacity-100' />
                <div className='absolute  lg:top-4 lg:left-4 top-2 left-2 flex gap-2 text-[11px]'>
                  {/* <button className='bg-[#ECEAE2] py-1 px-2 rounded-sm'>Curated by Shea</button> */}
                  <button className='bg-[#ECEAE2] py-1 px-2 rounded-sm lg:block hidden'>New</button>
                </div>
                <button className='absolute lg:block hidden bottom-4 left-5 cursor-pointer mx-auto w-[90%]  bg-white px-4 py-3 text-sm font-medium text-black opacity-0 transition duration-300 group-hover:opacity-100'>Add to Cart</button>
              </div>
              <h2 className='cursor-pointer sm:text-base text-sm mt-3'>Cumberland Coffee Table</h2>
              <p className='sm:text-base text-sm'>From $2,195.00</p>
            </div>

          </figure>

        </div>
      </div>

      <div className='lg:mx-[50px] mx-[20px] lg:py-10 py-5 flex flex-col gap-3 text-sm'>
        <h5 className='text-xl font-light'>McGee & Co. Living Room Furniture</h5>
        <p>Our collection of living room furniture is thoughtfully designed and curated to make your home feel truly beautiful. In a balance of trendy and timeless, each new collection has pieces to suit a variety of spaces. When you choose McGee & Co.living room furniture pieces for your home, your spaces and decor choices will feel elevated and intentional.</p>
        <p>Create your ideal space for entertaining, resting, or enjoying conversation with family and friends with our designer selection of living room furniture. From sofas and sectionals to lounge chairs and ottomans, our made-to-order upholstery collection brings a lasting personal touch to your home. Find coffee tables, side tables, bookcases, and cabinets to fill a space and display your personal decor. Find benches and consoles to anchor transitional areas and to display lighting or stacked books. As you browse McGee & Co. living room furniture, find additional product details at the bottom of each product page. You can also see any made-to-order upholstery pieces in your own space by selecting the ‘view it in your space’ button in the top left of each photo. Each piece features creative details that give life to your home.</p>
        <p>When styling a living room, your furniture choices set the tone. Play with the palette, fabric, shape, texture, and material of living room furniture to curate a style that is truly yours. Our consoles, coffee tables, and cabinets feature premium yet unique materials and finishes. Choose a bookshelf made from color-finished wood, a console made from reclaimed wood, or a coffee table made from travertine. Our upholstery collection ranges from linen to performance fabric to velvet and mohair. Balance your space with different materials – it will keep your living room feeling intentionally collected. When your space feels inviting, comfortable, spacious, and personal to you, it will feel like home.</p>
      </div>

    </section>
  )
}

