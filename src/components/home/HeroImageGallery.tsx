import Image from "next/image";

export function HeroImageGallery() {
  return (
    <>
      {/* Center Panel: Large actual Vinayak Mobile shop interior photograph */}
      <div className="relative h-full flex-1 overflow-hidden bg-[#f5f5f5]">
        <Image
          src="/images/shop/shop-interior-main.jpg"
          alt="Vinayak Mobile main store interior showing smartphone brand displays and product shelves"
          fill
          priority
          sizes="(min-width: 1536px) 52vw, 50vw"
          className="object-cover object-left-top"
        />
      </div>

      {/* Right Panel: Two smaller actual shop interior photographs with white borders & rounded corners */}
      <div className="flex h-full w-[22%] min-w-[260px] max-w-[380px] shrink-0 flex-col gap-3 bg-gradient-to-b from-[#7A0005] via-[#870000] to-[#6B0003] p-3">
        <div className="group relative flex-1 overflow-hidden rounded-2xl border-[2.5px] border-white bg-white shadow-lg">
          <Image
            src="/images/shop/shop-interior-corridor.jpg"
            alt="Vinayak Mobile store gallery aisle and glass display counters"
            fill
            priority
            sizes="22vw"
            className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        <div className="group relative flex-1 overflow-hidden rounded-2xl border-[2.5px] border-white bg-white shadow-lg">
          <Image
            src="/images/shop/shop-interior-laptop-counter.jpg"
            alt="Vinayak Mobile laptop counter and accessories shelves"
            fill
            priority
            sizes="22vw"
            className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      </div>
    </>
  );
}
