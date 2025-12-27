import { useTitle } from "../../hooks/useTitle"
import { CarouselComponent } from "./Carousel"
import { Category } from "./Category"
import { Intro } from "./Intro"

export const HomePage = () => {
  useTitle("Home");
  
  return (
    <main>
        <Intro />
        <CarouselComponent />
        <Category />
    </main>
  )
}
