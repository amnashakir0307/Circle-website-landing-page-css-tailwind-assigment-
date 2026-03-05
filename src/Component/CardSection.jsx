import React from 'react';

const CardSection = () => {

  const cards = [
    {
      id: 1,
      image: "public/Rectangle 45.png", 
      title: "Excepteur sint occaecat cupidatat non proident",
      desc: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos.",
    },
    {
      id: 2,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQV_2CrEi0WwEkoc9fwC_6TAecpYQgHyggBMQ&s",
      title: "Quis nostrum exercitationem ullam corporis suscipit laboriosam",
      desc: "Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam.",
    },
    {
      id: 3,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGRnOa52YpX0GC0gop0bGngxz-7JPxplK_uA&s",
      title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      desc: "Coluptatem accusantium doloremque laudantium, totam rem aperiam.",
    },
  ];

  return (
    <section className="bg-white py-[80px] px-[20px] md:px-[55px]">
      <div className="max-w-[1400px] mx-auto text-center">
        

        <h2 className="text-[32px] md:text-[40px] font-bold text-[#1b1b1b] mb-[50px]">
          Stay in the <span className="text-[#00c2cb]">know</span>
        </h2>

       
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[30px]">
          {cards.map((card) => (
            <div 
              key={card.id} 
              className="bg-[#f9f9f9] border border-gray-100 rounded-[8px] overflow-hidden text-left flex flex-col h-full shadow-sm hover:shadow-md transition"
            >
            
              <div className="h-[220px] overflow-hidden">
                <img 
                  src={card.image} 
                  alt="Card" 
                  className="w-full h-full object-cover"
                />
              </div>

         
              <div className="p-[25px] flex flex-col flex-grow">
                <h3 className="text-[18px] font-bold text-[#1b1b1b] mb-[15px] leading-[1.4]">
                  {card.title}
                </h3>
                <p className="text-[14px] text-gray-500 mb-[25px] leading-[1.6]">
                  {card.desc}
                </p>
                
            
                <div className="mt-auto">
                  <button className="bg-[#00c2cb] text-white text-[13px] font-semibold py-[10px] px-[25px] rounded-[4px] hover:text-[#00c2cb] border-[2px]  hover:border-[#00c2cb] hover:bg-[white] transition">
                    Read more
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default CardSection;