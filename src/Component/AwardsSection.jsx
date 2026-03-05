import React from 'react';

const AwardsSection = () => {

  const awards = [
    {
      id: 1,
      img: "public/Vector.png", 
      text: "Market leader across 18 categories",
      bgColor: "bg-[#fff5f5]",
    },
    {
      id: 2,
      img: "public/image 23.png",
      text: "Most loved SaaS tool in 2021",
      bgColor: "bg-[#fdf2f8]", 
    },
    {
      id: 3,
      img: "public/image 27.png",
      text: "Category leader in 2022",
      bgColor: "bg-[#f0fdfa]", 
    },
    {
      id: 4,
      img: "public/image 23.png",
      text: "Most recommended tool in 2021",
      bgColor: "bg-[#f5f3ff]", 
    },
    {
      id: 5,
      img: "public/image 27.png",
      text: "Champion in survey tool 2022",
      bgColor: "bg-[#fffbeb]",
    },
    {
      id: 6,
      img: "public/Vector.png",
      text: "Top performer spring 2021",
      bgColor: "bg-[#fff7ed]", 
    },
  ];

  return (
    <section className="bg-white py-[100px] px-[20px] md:px-[55px]">
      <div className="max-w-[903px] max-h-[697] mx-auto text-center">
        

        <p className="text-[#00c2cb] text-[12px]  tracking-[2px] uppercase mb-[15px]">
       BULIT FOR PEOPLE
        </p>


        <h2 className="text-[8px] s:text-[12px] md:text-[36px] font-medium text-[#1b1b1b] mb-[60px]">
       <span className="font-bold">Easy </span> for a beginnners <span className="font-bold">Powerfull </span> for expert
        </h2>

        <div className="grid grid-cols-1  sm:grid-cols-2 lg:grid-cols-3 gap-[25px]">
          {awards.map((item) => (
            <div 
              key={item.id} 
              className={`${item.bgColor} rounded-[8px] p-[40px] flex flex-col items-center justify-center min-h-[280px] transition-transform hover:scale-[1.02]`}
        >
              <div className="h-[80px] flex items-center justify-center mb-[25px]">
                <img 
                  src={item.img} 
                  alt="Award Badge" 
                  className="max-h-full w-auto object-contain"
                />
              </div>

             
              <p className="text-[15px] font-bold text-[#1b1b1b] leading-[1.5] max-w-[180px]">
                {item.text}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default AwardsSection;