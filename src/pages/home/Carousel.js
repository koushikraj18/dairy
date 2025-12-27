import { Carousel } from "flowbite-react";

export function CarouselComponent() {

  return (
    <div className="h-64 my-20 sm:h-64 xl:h-80 2xl:h-96">
      <Carousel>
        <img src="https://images.unsplash.com/photo-1760776140488-32fcfab4066a" alt="..." />
        <img src="https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d" alt="..." />
        <img src="https://images.unsplash.com/photo-1567206563064-6f60f40a2b57" alt="..." />
        <img src="https://images.unsplash.com/photo-1717082778340-6bcc3a24f33d" alt="..." />
        <img src="https://images.unsplash.com/photo-1635415720363-99434d8fcf11" alt="..." />
        <img src="https://plus.unsplash.com/premium_photo-1726754628951-0ebd834300f1" alt="..." />
      </Carousel>
    </div>
  );
}
