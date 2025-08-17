import FlavorSwiper from "../components/FlavorSwiper"


const FlavorSection = () => {
  return (
    <section className='flavor-section'>
      <div className='py-15 xl:py-28 '>
        <div className='text-center text-3xl md:text-4xl xl:text-6xl font-semibold mb-5 xl:mb-10'>
          <h1>We have 6 freaking delicious flavors</h1>
        </div>
        <FlavorSwiper/>
      </div>
    </section>
  )
}

export default FlavorSection