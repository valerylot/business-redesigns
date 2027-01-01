import Image from "next/image"

const ContactMap = () => {
    return (
        <div className="flex flex-col-reverse md:flex-row items-stretch gap-5 md:gap-6 px-5 my-5 mx-auto max-w-7xl mt-10 pb-20">
            <div className="w-full md:w-[60%]">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3137.0173634838548!2d-121.15095799999999!3d38.163036!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x809a9ded81d832a3%3A0xebf790863872564a!2s13429%20CA-88%2C%20Lockeford%2C%20CA%2095237!5e0!3m2!1sen!2sus!4v1798684169618!5m2!1sen!2sus"
                    className="w-[350px] h-[300px] md:w-[600px] md:h-[380px]"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                />
            </div>

            <div className="w-full md:w-[40%] flex flex-col">
                <Image
                    src="/Sunny Jalicience Taqueria Corner.png"
                    alt="image of jalicience taqueria storefront"
                    width={600}
                    height={400}
                    className="border-3 border-b-black border-r-black rounded-xl "
                />
                <p className="font-script text-chile text-4xl">Look for the yellow arches</p>
            </div>
        </div>
    )
}

export default ContactMap