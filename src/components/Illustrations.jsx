import Image from "next/image";
import React from "react";

const Illustrations = () => {
  return (
    <>
      <div className="flex flex-col gap-5">
        <div className="w-full   rounded-xl bg-white shadow-xl flex flex-col gap-4 p-4  border-2 border-gray-200">
          <div>
            <h3 className="text-[#4e73df] text-[14px] font-semibold">
              Illustrations
            </h3>
          </div>
          <hr className="-mx-5 border-gray-300" />
          <div className="flex flex-col gap-5 pt-5">
            <div className="flex justify-center gap-2">
              <Image
                src="/undraw_posting_photo.svg"
                width={350}
                height={500}
                alt="Illustrations image"
                loading="eager"
              />
            </div>
            <div>
              <p className="text-[#858796]">
                Add some quality, svg illustrations to your project courtesy of{" "}
                <a
                  href="https://undraw.co/"
                  className="text-[#4e73df] hover:text-blue-700 duration-200 hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  unDraw
                </a>
                , a constantly updated collection of beautiful svg images that
                you can use completely free and without attribution!
              </p>

              <a
                href="https://undraw.co/"
                className="inline-block text-[#4e73df] hover:text-blue-700 duration-200 hover:underline mt-5"
                target="_blank"
                rel="noopener noreferrer"
              >
                Browse Illustrations on unDraw →
              </a>
            </div>
          </div>
        </div>

        <div className="w-full rounded-xl bg-white shadow-xl flex flex-col gap-4 p-4  border-2 border-gray-200">
          <div>
            <h3 className="text-[#4e73df] text-[14px] font-semibold">
              Development Approach
            </h3>
          </div>
          <hr className="text-gray-300 -mx-4" />

          <p className="text-[#858796]">
            SB Admin 2 makes extensive use of Bootstrap 4 utility classes in
            order to reduce CSS bloat and poor page performance. Custom CSS
            classes are used to create custom components and custom utility
            classes.
          </p>
          <p className="text-[#858796]">
            Before working with this theme, you should become familiar with the
            Bootstrap framework, especially the utility classes.
          </p>
        </div>
      </div>
    </>
  );
};

export default Illustrations;
