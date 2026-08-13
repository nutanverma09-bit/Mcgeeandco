import  {React, useEffect } from 'react'


export default function Home() {

  return (
    <section>
      <div className='cursor-pointer lg:bg-[#A48758] bg-[#776F56] text-center text-white italic py-3 font-thin text-2xl'>
        <p>Free Shipping Sitewide on Orders $3,000+</p>
      </div>
      <div className='flex min-h-[100vh] items-center justify-center bg-[url(/Images/imgi_27_D_Hero.jpg)] bg-cover bg-center hidden lg:block'>
        <div className='text-center text-white'>
          <p className='text-sm font-bold uppercase'>Introducing</p>
          <h1 className='text-[78px] font-[cormorant-garamond] leading-[80px] py-4'>The Drapery<br/> Collection</h1>
          <p className='font-[libertinus-serif] py-3'>Designer-quality drapery in 100% Belgian linen,<br/>with a double pinch pleat and premium finishes.</p>
          <button className='mt-4 bg-white px-6 py-4 uppercase font-normal text-black cursor-pointer
                  hover:bg-black hover:text-white'>Shop Drapery</button>
        </div>
      </div>
      <div className='relative flex min-h-[100vh] items-center justify-center overflow-hidden bg-black lg:hidden'>
        <video
          className='absolute inset-0 h-full w-full object-cover'
          src='https://cdn.shopify.com/videos/c/o/v/2283691d4855459892a3668aa17de77b.mp4'
          autoPlay
          muted
          loop
          playsInline
        />
        <div className='relative z-10 text-center text-white px-4'>
          <p className='text-sm font-bold uppercase'>Introducing</p>
          <h1 className='text-[42px] sm:text-[56px] lg:text-[78px] font-[cormorant-garamond] leading-[1.1] py-4'>The Drapery<br/> Collection</h1>
          <button className='mt-4 bg-white px-6 py-4 uppercase font-normal text-black cursor-pointer hover:bg-black hover:text-white'>Shop Drapery</button>
        </div>
      </div>
      <figure className='py-10'>
        <img src='/Images/imgi_54.webp' className='sm:block hidden'/>
        <img src='/Images/imgi_55.webp' className='block sm:hidden'/>
      </figure>
      <div className='bg-[#F8F7F4] lg:py-11 lg:px-15 py-5 px-4 flex flex-col lg:gap-10 gap-5'>
        <h2 className='font-[cormorant-garamond] text-[32px]'>Shop By Category</h2>
        <figure className='grid lg:grid-cols-3 grid-cols-1 lg:gap-8 gap-4'>
          <div className='flex flex-col gap-4 lg:text-lg'>
              <img src='/Images/imgi_47_Category1_LivingRoom.jpg' className='cursor-pointer '/>
              <h3 className='lg:text-left text-center'>Living Room</h3>
          </div>
          <div className='flex flex-col gap-4 text-lg'>
              <img src='/Images/imgi_48_Category2_Bedroom.jpg' className='cursor-pointer'/>
              <h3 className='lg:text-left text-center'>Bedroom</h3>
          </div>
          <div className='flex flex-col gap-4 text-lg'>
              <img src='/Images/imgi_49_Category3_DiningRoom.jpg' className='cursor-pointer'/>
              <h3 className='lg:text-left text-center'>Dining Room</h3>
          </div>
        </figure>
      </div>
      <div className='bg-[url(/Images/imgi_50_D.jpg)] min-h-[100vh] bg-cover bg-center lg:block hidden'>
        <div className=' text-white p-[40px_60px] flex flex-col gap-2'>
          <p className='uppercase text-sm font-semibold tracking-wider'>Custom Upholstery in 35+ Fabrics & Colorways</p>
          <h4 className='text-[38px] font-[cormorant-garamond]'>Tailored Comfort</h4>
          <div>
            <button className='mt-2 bg-white px-6 py-4 uppercase font-normal text-black cursor-pointer
                  hover:bg-black hover:text-white'>Shop Now</button>
          </div>
        </div>
      </div>
      <div className='bg-[url(/Images/imgi_44_D_WideImageBlock3_Hosting.jpg)] min-h-[100vh] bg-cover bg-center lg:hidden block'>
        <div className=' text-white p-[20px_10px] flex flex-col gap-2'>
          <p className='uppercase text-sm font-semibold tracking-wider'>Custom Upholstery in 35+ Fabrics & Colorways</p>
          <h4 className='text-[38px] font-[cormorant-garamond]'>Tailored Comfort</h4>
          <div>
            <button className='mt-2 bg-white px-6 py-4 uppercase font-normal text-black cursor-pointer
                  hover:bg-black hover:text-white'>Shop Now</button>
          </div>
        </div>
      </div>
      <div className='p-11 bg-[#F8F7F4] flex sm:flex-row flex-col gap-10'>
        <div className='flex flex-col lg:gap-4 gap-2 text-sm'>
          <img src='/Images/imgi_51_FeaturedCollection1_Ottomans.gif'/>
          <h3 className='lg:text-[24px] text-xl font-light'>Small Pieces, Big Impact</h3>
          <p className='leading-6 lg:block hidden'>From a coffee table to extra seating or a bench at the end of the bed, our poufs, stools, and ottomans bring versatility to every room.</p>
          <p className='underline cursor-pointer hover:text-[#656159]'>Shop Ottomans, Stools & More</p>
        </div>
        <div className='flex flex-col gap-4 text-sm'>
          <img src='/Images/imgi_52_FeaturedCollection2.jpg'/>
          <h3 className='lg:text-[24px] text-xl font-light'>Layers of Light</h3>
          <p className='leading-6 lg:block hidden'>Summer days are long, but thoughtful lighting is what makes a home feel warm and inviting after the sun goes down.</p>
          <p className='underline cursor-pointer hover:text-[#656159]'>Shop Lighting</p>
        </div>

      </div>
      <div className='lg:py-11 lg:px-15 py-5 px-4 flex flex-col gap-10'>
        <h2 className='font-[cormorant-garamond] text-[32px]'>Shop The Look</h2>
        <figure className='grid lg:grid-cols-3 grid-cols-1 gap-8'>
          <div className='flex flex-col gap-2 text-lg'>
              <img src='/Images/imgi_34_STL1_Living.jpg' className='cursor-pointer'/>
              <h3 className='text-lg font-[cormorant-garamond]'>Summer Cottage Kitchen</h3>
              <p className=' text-sm tracking-wider lg:block hidden'>A bright, welcoming space where the island naturally becomes the center of it all. </p>
          </div>
          <div className='flex flex-col gap-2 text-lg'>
              <img src='/Images/imgi_35_STL2_Bed.jpg' className='cursor-pointer'/>
              <h3 className='text-lg font-[cormorant-garamond]'>Seaside Heritage</h3>
              <p className=' text-sm tracking-wider lg:block hidden'>A nod to classic coastal living, where tradition blends with heirloom-inspired touches.</p>
          </div>
          <div className='flex flex-col gap-2 text-lg'>
              <img src='/Images/imgi_36_STL3_Dining.jpg' className='cursor-pointer'/>
              <h3 className='text-lg font-[cormorant-garamond]'>Alfresco Dining</h3>
              <p className=' text-sm tracking-wider lg:block hidden'>Quality-crafted pieces that blend elegance with effortless entertaining. </p>
          </div>
        </figure>
        <div className='text-center'>
          <button className='mt-4  px-6 py-4 uppercase font-normal cursor-pointer
                  bg-black text-white'>Shop All Looks</button>
        </div>
      </div>
      <div className='bg-[url(/Images/imgi_37_D_WideImageBlock2.jpg)] min-h-[100vh] bg-cover bg-center lg:block hidden'>
        <div className=' text-white p-[40px_60px] flex flex-col gap-2'>
          <p className='uppercase text-sm font-semibold tracking-wider'>Shea's Summer Edit</p>
          <h4 className='text-[38px] font-[cormorant-garamond]'>Curated for You</h4>
          <div>
            <button className='mt-2 bg-white px-6 py-4 uppercase font-normal text-black cursor-pointer
                  hover:bg-black hover:text-white'>Shop Now</button>
          </div>
        </div>
      </div>
      <div className='bg-[url(/Images/imgi_45_D_WideImageBlock4_Halloween_Skinnynotext_1.jpg)] min-h-[100vh] bg-cover bg-center lg:hidden '>
        <div className=' text-white p-[20px_10px] flex flex-col gap-2'>
          <p className='uppercase text-sm font-semibold tracking-wider'>Shea's Summer Edit</p>
          <h4 className='text-[38px] font-[cormorant-garamond]'>Curated for You</h4>
          <div>
            <button className='mt-2 bg-white px-6 py-4 uppercase font-normal text-black cursor-pointer
                  hover:bg-black hover:text-white'>Shop Now</button>
          </div>
        </div>
      </div>

    </section>
  )
}
