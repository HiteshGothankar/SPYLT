import { useMediaQuery } from "react-responsive"

const FooterSection = () => {

    const isMobile = useMediaQuery({
        query: "(max-width: 768px)",
    });

    return (
        <section className="footer-section">
            <img src="/images/footer-dip.png" alt="" className="w-full object-cover translate-y-1" />

            <div className="2xl:h-[110dvh] relative md:pt-[0vh] pt-[10vh]">
                <div className="overflow-hidden z-10">
                    <h1 className="text-[2.4rem] md:text-[5rem] lg:text-[5.8rem] xl:text-[6.4rem] font-bold uppercase leading-[9vw] tracking-[-.35vw] text-center text-milk py-5 ">#CHUGRESPONSIBLY</h1>
                </div>

                {isMobile ? (
                    <img
                        src="/images/footer-drink.png"
                        className="absolute top-0 object-contain mix-blend-lighten"
                    />
                ) : (
                    <video
                        src="/videos/splash.mp4"
                        autoPlay
                        playsInline
                        muted
                        className="absolute top-0 object-contain mix-blend-lighten"
                    />
                )}


                <div className="flex-center gap-5 relative z-10 md:mt-20 mt-5">
                    <div className="social-btn">
                        <img src="./images/youtube.png" alt="" />
                    </div>
                    <div className="social-btn">
                        <img src="./images/instagram.png" alt="" />
                    </div>
                    <div className="social-btn">
                        <img src="./images/email.png" alt="" />
                    </div>
                </div>


                <div className="copyright-box">
                    <p>Copyright © 2025 Spylt - All Rights Reserved</p>
                </div>

            </div>
        </section>
    )
}

export default FooterSection