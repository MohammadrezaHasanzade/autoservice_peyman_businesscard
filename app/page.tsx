import Image from "next/image";
import { userInfo } from "@/config/conf";
import DynamicText from "@/components/DynamicText/DynamicText";
import { FaMobileScreenButton } from "react-icons/fa6";
import { BsInstagram, BsTelegram, BsWhatsapp } from "react-icons/bs";
import Link from "next/link";

export default function Page() {
  return (
    <section className="relative w-full min-h-screen h-screen ">
      <Image
        src={userInfo.bgImgSrc}
        alt="backgroundImage"
        sizes="(max-width: 768px) 100vw, (max-width:1200px) 100vw, 100vw"
        fill
        loading="eager"
        className="object-cover object-right fixed top-0 right-0 -z-20"
      />
      <Link
        dir="ltr"
        href={"https://wa.me/989301968800"}
        target="_blank"
        rel="noopener noreferrer"
        className="text-orange-700 absolute bottom-0 left-2 flex justify-start items-start gap-3 z-40"
      >
        <span className="text-xs font-bold">by</span>
        <h1 className="font-black text-sm">mr. ROBOT</h1>
      </Link>
      <section className="z-50 text-white w-full max-h-screen h-screen backdrop-brightness-100 flex flex-col justify-start items-center gap-5 pt-5 bg-linear-to-t from-black/90 via-black/50 to-black/10">
        <Image
          src={userInfo.logoImg}
          alt="logo image"
          height={180}
          width={180}
          sizes="(max-width: 130px) 30vw, (max-width:50px) 30vw, 20vw"
          loading="eager"
          className=" rounded-full"
        />
        <div className="flex flex-col justify-center items-center gap-3 text-pretty">
          <p className="font-semibold text-2xl shine-text-gold">
            {userInfo.title_one}
          </p>
          <h2 className="text-4xl font-black shine-text text-wrap text-center">
            {userInfo.business_name}
          </h2>

          <p className="font-bold text-lg shine-text-gold">
            {userInfo.title_two}
          </p>
          <Link
            href={`tel:${userInfo.phoneNumber}`}
            className="font-semibold text-2xl flex justify-center items-center gap-2 hover:scale-105 transition-all"
          >
            <span className="tracking-wider shine-text">{userInfo.phone}</span>
            <span className="shine-text">
              <FaMobileScreenButton />
            </span>
          </Link>
          <DynamicText data={userInfo.title_three} />
        </div>
        <div className="w-full flex flex-col justify-center items-center gap-5 text-pretty pb-10">
          <div className="flex flex-col justify-center items-center gap-3">
            <p className="text-gray-200 font-semibold">
              ما را در شبکه های اجتماعی دنبال کنید
            </p>
            <div className="flex justify-center items-center gap-5">
              <Link
                href={`https://wa.me/${userInfo.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:scale-110 transition-all"
              >
                <span className="text-5xl text-green-500">
                  <BsWhatsapp />
                </span>
              </Link>
              <Link
                href={`https://t.me/${userInfo.telegram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:scale-110 transition-all"
              >
                <span className="text-5xl text-sky-500">
                  <BsTelegram />
                </span>
              </Link>
              <Link
                href={`https://instagram.com/${userInfo.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:scale-110 transition-all"
              >
                <span className="text-5xl text-pink-400">
                  <BsInstagram />
                </span>
              </Link>
            </div>
          </div>
          <div className="flex flex-col justify-center items-center gap-3">
            <h5 className="text-gray-200 font-bold">آدرس و مسیریابی</h5>
            <p className="text-gray-300 text-sm text-wrap text-center">
              {userInfo.address}
            </p>
            <div className="flex justify-center items-center gap-10">
              <a
                href={`https://nshn.ir/?lat=${userInfo.lat}&lng=${userInfo.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:scale-110 transition-all"
              >
                <Image
                  src={"/logo/Neshan-Logo.svg"}
                  alt="neshan app logo"
                  width={100}
                  height={50}
                />
              </a>
              <a
                href={`${userInfo.balad_loc}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:scale-110 transition-all"
              >
                <Image
                  src={"/logo/Balad-Logo.svg"}
                  alt="balad app logo"
                  width={50}
                  height={50}
                />
              </a>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
}
